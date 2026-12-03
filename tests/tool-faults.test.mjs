import assert from 'node:assert/strict';
import { test } from 'node:test';
import { answerText, assertAnswerRules, call } from './helpers/field-evals.mjs';

const audit = {
  company_name: 'CrowdStrike',
  product_description: 'CrowdStrike Falcon. A customer story describes how a fintech reduced alert triage time.',
  target_customer: 'Security operations leaders at enterprise companies',
  problem_solved: 'Analysts have to collect alerts from separate consoles',
  your_sector: 'cybersecurity',
};

async function answer(args) {
  const result = await call('impact_full_audit', { ...audit, ...args });
  const text = answerText(result);
  assert.ok(!result.isError, text);
  assertAnswerRules(text);
  return text;
}

test('a CrowdStrike customer story does not make the seller a fintech', async () => {
  const text = await answer({});
  assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
  assert.match(text, /a fintech reduced alert triage time/);
});

test('the audit flags a conflicting seller description alongside a customer story', async () => {
  const text = await answer({
    company_name: 'Example Pay',
    product_description: 'We are a financial technology provider. Customer story: A security operations team centralized alert triage.',
  });
  assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description reads as Fintech/);
  assert.match(text, /Sentence read: "We are a financial technology provider\."/);
});

test('the audit still flags an explicit seller exclusion', async () => {
  const text = await answer({ product_description: 'We are not a cybersecurity vendor.' });
  assert.match(text, /\*\*Sector conflict:\*\*.*explicitly excludes that sector/);
});

test('the audit reads a named seller description after a customer story', async () => {
  const text = await answer({
    company_name: 'Aster',
    product_description: 'A customer story describes how a regional retailer cut manual review. Aster is a fintech payments processor.',
  });
  assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description reads as Fintech/);
  assert.match(text, /Sentence read: "Aster is a fintech payments processor\."/);
});

test('the audit reads an explicit seller exclusion after a customer story', async () => {
  const text = await answer({
    product_description: 'A customer story describes how a regional retailer cut manual review. The company is not a cybersecurity provider.',
  });
  assert.match(text, /\*\*Sector conflict:\*\*.*explicitly excludes that sector/);
});

test('the audit reads a straight apostrophe in a seller exclusion after a case study', async () => {
  // The retailer cut manual review. The seller says its own company is not a Cybersecurity provider.
  const seller = "Our company isn't a cybersecurity provider.";
  const text = await answer({ product_description: `Case study: A retailer cut manual review. ${seller}` });
  assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description explicitly excludes that sector/);
  assert.ok(text.includes(`Sentence read: "${seller}".`));
});

test('the audit reads a curly apostrophe in a named seller exclusion after a story', async () => {
  // The studio is the named seller. Its own denial rules out the selected Cybersecurity category.
  const seller = 'Example Studio isn’t a cybersecurity provider.';
  const text = await answer({
    company_name: 'Example Studio',
    product_description: `Customer story: A retailer cut manual review. ${seller}`,
  });
  assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description explicitly excludes that sector/);
  assert.ok(text.includes(`Sentence read: "${seller}".`));
});

test('the audit keeps a customer exclusion inside a single quoted story', async () => {
  // Both the possessive and the denial belong to the customer. The seller has not excluded Cybersecurity.
  const text = await answer({
    product_description: "Customer quote: 'Our users' review process was simplified. Our company isn't a cybersecurity provider.'",
  });
  assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
});

test('the audit reads a curly apostrophe in a seller category after a case study', async () => {
  // The case study is about the retailer. The seller identifies as Fintech, which conflicts with Cybersecurity.
  const seller = 'We’re a fintech payments processor.';
  const text = await answer({ product_description: `Case study: A retailer cut manual review. ${seller}` });
  assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description reads as Fintech/);
  assert.ok(text.includes(`Sentence read: "${seller}".`));
});

test('the audit reads a straight apostrophe in a seller category after a story', async () => {
  // The quoted story stops at the closing mark. The seller then names Software as its category and gives no Cybersecurity evidence.
  const seller = "We're a software provider.";
  const text = await answer({ product_description: `Customer quote: 'We cut manual review' ${seller}` });
  assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description reads as Software/);
  assert.ok(text.includes(`Sentence read: "${seller}".`));
});

test('the audit keeps a contracted customer category inside the story', async () => {
  // The customer's fintech identity is still inside the quotation. It cannot override the seller's Cybersecurity selection.
  const text = await answer({ product_description: 'Customer story: “We cut manual review. We’re a fintech payments processor.”' });
  assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
});

test('a description of the named customer after a story label stays out of the sector check', async () => {
  const text = await answer({
    product_description: 'CrowdStrike Falcon. Customer story: Alert triage at Aster. Aster is a fintech payments processor.',
  });
  assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
});

test('all sentences in a quoted customer story stay out of the sector check', async () => {
  const text = await answer({
    company_name: 'Example Security',
    product_description: 'Customer story: "We implemented the cybersecurity product. We are a fintech payments processor."',
  });
  assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
  assert.match(text, /We are a fintech payments processor/);
});

test('the audit reads a seller description after a multiline customer quote ends', async () => {
  const text = await answer({
    company_name: 'Example Pay',
    product_description: 'Customer quote:\n“We implemented the software.\nWe are a cybersecurity provider.” Example Pay is a fintech payments processor.',
  });
  assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description reads as Fintech/);
  assert.match(text, /Sentence read: "Example Pay is a fintech payments processor\."/);
});

test('the audit reads a seller exclusion after a single quoted customer story ends', async () => {
  const text = await answer({
    company_name: 'Example Security',
    product_description: "Customer story: 'We're using the software on our users' systems. We are a cybersecurity provider.' The company is not a cybersecurity provider.",
  });
  assert.match(text, /\*\*Sector conflict:\*\*.*explicitly excludes that sector/);
  assert.match(text, /Sentence read: "The company is not a cybersecurity provider\."/);
});

test('possessive apostrophes stay inside a customer story', async () => {
  for (const product_description of [
    "Customer story: 'Our users' IT systems improved. We are a fintech payments processor.'",
    'Customer story: ‘Our users’ IT systems improved. We are a fintech payments processor.’',
    "Customer story: 'Our users' reported timings improved. We are a fintech payments processor.'",
  ]) {
    const text = await answer({ company_name: 'Example Seller', product_description });
    assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
  }
});

test('a closing single quote followed directly by the seller statement ends the story', async () => {
  const text = await answer({
    company_name: 'Example Pay',
    product_description: "Customer story: 'Our users' IT systems improved' Example Pay is a fintech payments processor.",
  });
  assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description reads as Fintech/);
  assert.match(text, /Sentence read: "Example Pay is a fintech payments processor\."/);
});

for (const { story, seller, excludes } of [
  // The first sentence is about a retailer. Our firm is the seller, so its denial excludes Cybersecurity.
  { story: 'Success story: A retailer cut review time.', seller: 'Our firm isn’t a cybersecurity provider.', excludes: true },
  // Our own organisation still refers to the seller. Its explicit denial excludes Cybersecurity.
  { story: 'Client feedback: A finance team now reviews requests sooner.', seller: 'Our own organisation is not a cybersecurity company.', excludes: true },
  // The same seller subject affirms the selected sector. The customer's result does not change it.
  { story: 'Success story: A retailer cut review time.', seller: 'Our firm is a cybersecurity provider.', excludes: false },
  // The firm can refer to the retailer in the story. The sentence does not name or possessively identify the seller.
  { story: 'Success story: A retailer cut review time.', seller: 'The firm is fintech.', excludes: false },
]) {
  test(`attributes the firm statement after a story to the seller: ${seller}`, async () => {
    const text = await answer({ product_description: `${story} ${seller}` });
    if (excludes) {
      assert.match(text, /\*\*Sector conflict:\*\* You selected Cybersecurity, but the description explicitly excludes that sector/);
      assert.ok(text.includes(`Sentence read: "${seller}".`));
    } else {
      assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
    }
  });
}

for (const { seller, name, conflict } of [
  // The name in the seller field matches the possessive subject, so Fintech conflicts with Cybersecurity.
  { seller: 'Example Seller’s business is fintech.', name: 'Example Seller', conflict: 'Fintech' },
  // The straight apostrophe and firm noun still link the subject to the seller. Telecom conflicts.
  { seller: "Example Seller's firm is a telecom provider.", name: 'Example Seller', conflict: 'Telecom' },
  // A longer company name merely starts with the seller's name. That other firm's industry is not seller evidence.
  { seller: 'Example Seller Labs’ business is fintech.', name: 'Example Seller', conflict: null },
]) {
  test(`checks ownership of the subject after a case study: ${seller}`, async () => {
    const text = await answer({ company_name: name, product_description: `Case study: A regional retailer cut review time. ${seller}` });
    if (conflict) {
      assert.ok(text.includes(`the description reads as ${conflict}`));
      assert.ok(text.includes(`Sentence read: "${seller}".`));
    } else {
      assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
    }
  });
}

for (const { description, seller } of [
  // Both sentences are spoken by the testimonial's operations team. Fintech belongs to the customer.
  { description: 'Testimonial from an operations team: “We shortened reviews. We are a fintech payments processor.”' },
  // Reported client speech remains customer evidence through the second sentence. The seller then says it is Telecom.
  { description: "A regional client wrote: 'We shortened reviews. We are a fintech payments processor.'", seller: 'Our firm is a telecom provider.' },
  // A line break inside a buyer review does not start seller speech, even when the next sentence begins with We.
  { description: 'Buyer review by the operations team:\n“We shortened reviews.\nWe are a fintech payments processor.”' },
]) {
  test(`keeps industry inside attributed customer speech: ${description.split(':')[0]}`, async () => {
    const text = await answer({ product_description: seller ? `${description} ${seller}` : description });
    assert.match(text, /We are a fintech payments processor/);
    assert.doesNotMatch(text, /the description reads as Fintech/);
    if (seller) assert.ok(text.includes(`Sentence read: "${seller}".`));
    else assert.doesNotMatch(text, /\*\*Sector conflict:\*\*/);
  });
}
