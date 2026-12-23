// Keep the parent responsive even if a synchronous call never returns.
import assert from "node:assert/strict";
import { Worker, parentPort, workerData } from "node:worker_threads";

const limitMs = 15_000;

if (workerData?.benchmark === import.meta.url) {
  const { moduleUrl, exportName, inputs } = workerData;
  // Exclude other V8 threads where the runtime provides a per thread clock.
  const clock = process.threadCpuUsage ?? process.cpuUsage;
  const started = clock();
  const fn = (await import(moduleUrl))[exportName];
  const measure = (input, repetitions = 1) => {
    const start = clock();
    let output;
    for (let run = 0; run < repetitions; run++) output = fn(input);
    const cpu = clock(start);
    assert.equal(typeof output, "string");
    return (cpu.user + cpu.system) / (1000 * repetitions);
  };

  for (const input of inputs) {
    const quarter = input.slice(0, Math.ceil(input.length / 4));
    fn(quarter);
    fn(input);
    // Interleave sizes. Four quarter calls cover the same number of characters
    // as one full call and keep short measurements above coarse clock ticks.
    const quarters = [];
    const fullRuns = [];
    for (let round = 0; round < 7; round++) {
      if (round % 2 === 0) quarters.push(measure(quarter, 4));
      fullRuns.push(measure(input));
      if (round % 2 === 1) quarters.push(measure(quarter, 4));
    }
    // Collections can inflate several samples for allocation-heavy inputs.
    // Compare the lower quartile of both fixed sets (second of seven), so a
    // single unusually fast sample cannot decide the growth check either.
    // Every full call still counts towards the peak CPU limit.
    const lowerQuartile = runs => [...runs].sort((a, b) => a - b)[1];
    const total = clock(started);
    assert.ok((total.user + total.system) / 1000 < limitMs, "worker CPU budget exceeded");
    parentPort.postMessage([lowerQuartile(quarters), lowerQuartile(fullRuns), Math.max(...fullRuns)]);
  }
}

export async function assertCpuBudget(moduleUrl, exportName, inputs, budgetMs) {
  const worker = new Worker(new URL(import.meta.url), {
    workerData: { benchmark: import.meta.url, moduleUrl: String(moduleUrl), exportName, inputs },
  });
  const samples = [];
  let timer;
  try {
    await new Promise((resolve, reject) => {
      // Only a completed input renews the hang watchdog. Scheduling delays
      // across different inputs do not count against the total CPU budget.
      timer = setTimeout(() => reject(new Error(`no progress for ${limitMs} ms on input ${samples.length}`)), limitMs);
      worker.on("message", sample => {
        samples.push(sample);
        timer.refresh();
      });
      worker.once("error", reject);
      worker.once("exit", code => code === 0 ? resolve() : reject(new Error(`timing worker exited with code ${code}`)));
    });
  } finally {
    clearTimeout(timer);
    await worker.terminate();
  }
  assert.equal(samples.length, inputs.length);
  for (const [index, [small, large, peak]] of samples.entries()) {
    assert.ok(Number.isFinite(peak) && peak < budgetMs,
      `CPU budget exceeded on input ${index}: ${peak.toFixed(2)} ms >= ${budgetMs} ms`);
    // Four times the input allows up to eight times the CPU. A 5 ms floor
    // avoids dividing by timer noise for very cheap inputs. Quadratic growth
    // tends toward sixteen times and fails once the workload exceeds that floor.
    assert.ok(large < 8 * Math.max(small, 5),
      `superlinear CPU growth on input ${index}: ${small.toFixed(2)} -> ${large.toFixed(2)} ms`);
  }
  console.log(`timing CPU ms [quarter p25, full p25, peak full]: ${JSON.stringify(samples)}`);
}
