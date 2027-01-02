import test from 'node:test';
import assert from 'node:assert/strict';
import { answer } from './helpers/seller-texts.mjs';

const notes = async (change) => (await answer('Seller 08', 'audit', change)).split('**Before you use it:**')[1].split('###')[0];

test('quoted escaped input retains terminal punctuation without a dangling escape and bounds repeated long quotes', async () => {
  const short = await notes({ problem_solved: 'Teams ship faster!', key_differentiation: 'An audit trail!' });
  assert.match(short, /"Teams ship faster\\?!"/);
  assert.match(short, /"An audit trail\\?!"/);
  const long = await notes({ problem_solved: 'a'.repeat(279) + '!tail', key_differentiation: 'b'.repeat(3000) });
  assert.ok(long.length < 1000);
  assert.ok(!long.includes('\\...'));
  assert.ok(long.includes('..."'));
});
