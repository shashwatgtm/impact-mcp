import assert from 'node:assert/strict';
import { check, call, text } from './ph3-local.mjs';

const defaults = {
  target_customer: 'sales leaders at mid-size B2B software companies',
  category: 'call preparation software',
  product_name: 'the platform',
  unique_capability: 'One-page account brief before each call',
};
const channel = (out, heading) =>
  (out.split('**' + heading + '**')[1] || '').match(/\n> "(.*?)"/)?.[1] || 'MISSING';

check('Pinpoint no safe long boundary', async () => {
  const key_outcome =
    'a customer description that goes on and on '.repeat(60) + 'ZZOUTZZ ' + 'and a long tail '.repeat(40);
  const out = text(await call('impact_pinpoint_value', { ...defaults, key_outcome }));
  assert.equal(channel(out, 'Website Hero'),
    'MISSING: no safe clause break within 24 words. Add a complete outcome of 24 words or fewer.');
  assert.equal(out.split('ZZOUTZZ').length - 1, 1, 'the full long outcome appears only in its input row');
  assert.doesNotMatch(channel(out, 'Website Hero'), /Built for/);
});

for (const lead of ['Faster', 'Faster reviews']) {
  check('Pinpoint rejects a short cut after ' + lead, async () => {
    const tail =
      'then every regional purchasing team sees complete monthly variance reports covering every commercial transaction recorded across all major company operations during each calendar quarter';
    const key_outcome = lead + ', ' + tail;
    const out = text(await call('impact_pinpoint_value', { ...defaults, key_outcome }));
    assert.equal(
      channel(out, 'Website Hero'),
      'MISSING: no safe clause break within 24 words. Add a complete outcome of 24 words or fewer.',
    );
  });
}

check('Pinpoint accepts a complete clause of exactly 24 words', async () => {
  const lead =
    'Every operations team can see the entire monthly purchasing history including all requested quantities recorded during the last four quarters alongside approved budget totals';
  assert.equal(lead.split(/\s+/).length, 24);
  const key_outcome = lead + ', then every purchasing team sees a complete report';
  const out = text(await call('impact_pinpoint_value', { ...defaults, key_outcome }));
  assert.equal(channel(out, 'Website Hero'), lead + '. Built for sales leaders.');
});
