import { describe, expect, it } from 'vitest';
import { truncate } from './shared.js';

describe('truncate', () => {
  it('returns text unchanged when within the limit', () => {
    expect(truncate('hello', 5)).toBe('hello');
    expect(truncate('hi', 10)).toBe('hi');
  });

  it('adds an ellipsis when over the limit', () => {
    expect(truncate('hello world', 8)).toBe('hello...');
    expect(truncate('hello', 3)).toBe('...');
  });

  it('never exceeds the limit when the limit is under 3', () => {
    expect(truncate('hello', 2)).toBe('he');
    expect(truncate('hello', 1)).toBe('h');
    expect(truncate('hello', 0)).toBe('');
    expect(truncate('hello', -1)).toBe('');
  });
});
