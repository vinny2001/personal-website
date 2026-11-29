import { truncate } from './text';

describe('truncate', () => {
  it('leaves short text alone', () => {
    expect(truncate('Short and sweet.')).toBe('Short and sweet.');
    expect(truncate(undefined)).toBeUndefined();
  });

  it('cuts at a word boundary within the limit and adds an ellipsis', () => {
    const long = 'word '.repeat(60).trim();
    const out = truncate(long, 155);
    expect(out.length).toBeLessThanOrEqual(155);
    expect(out.endsWith('word…')).toBe(true);
  });

  it('drops trailing punctuation before the ellipsis', () => {
    expect(truncate('Alpha beta gamma, delta epsilon zeta eta theta', 20)).toBe(
      'Alpha beta gamma…'
    );
  });
});
