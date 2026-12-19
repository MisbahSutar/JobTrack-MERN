
import test from 'node:test';
import assert from 'node:assert/strict';
import { validateApplication } from '../src/utils/validation.js';

test('accepts a valid application', () => {
  const result = validateApplication({
    company: 'Example Co',
    role: 'Developer Intern',
    status: 'Applied'
  });
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, []);
});

test('rejects missing company and role', () => {
  const result = validateApplication({ company: ' ', role: '' });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(message => message.includes('Company')));
  assert.ok(result.errors.some(message => message.includes('role')));
});

test('rejects an unsupported status', () => {
  const result = validateApplication({
    company: 'Example',
    role: 'Developer',
    status: 'Unknown'
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(message => message.includes('status')));
});

test('rejects a job link without http or https', () => {
  const result = validateApplication({
    company: 'Example',
    role: 'Developer',
    jobLink: 'not-a-url'
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some(message => message.includes('http')));
});

test('rejects null input', () => {
  const result = validateApplication(null);
  assert.equal(result.valid, false);
});

test('rejects an invalid URL', () => {
  const result = validateApplication({
    company: 'Example',
    role: 'Developer',
    jobLink: 'https://'
  });
  assert.equal(result.valid, false);
});

test('rejects an invalid application date', () => {
  const result = validateApplication({
    company: 'Example',
    role: 'Developer',
    appliedDate: '2026-02-30'
  });
  assert.equal(result.valid, false);
});

test('accepts a valid application date', () => {
  const result = validateApplication({
    company: 'Example',
    role: 'Developer',
    appliedDate: '2026-12-19'
  });
  assert.equal(result.valid, true);
});
