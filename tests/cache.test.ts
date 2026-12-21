import { Cache } from '../src/utils/cache';

describe('Cache', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('enforces maxSize even when entries are inserted within the same millisecond', () => {
    const cache = new Cache<string>(2, 60_000);
    cache.set('a', '1');
    cache.set('b', '2');
    cache.set('c', '3');
    expect(cache.size()).toBe(2);
    expect(cache.get('c')).toBe('3');
  });

  it('does not evict another key when updating an existing key at capacity', () => {
    let now = 1_000;
    jest.spyOn(Date, 'now').mockImplementation(() => now);
    const cache = new Cache<string>(2, 60_000);
    cache.set('a', '1');
    now += 10;
    cache.set('b', '2');
    now += 10;
    cache.set('a', 'updated');
    expect(cache.size()).toBe(2);
    expect(cache.get('a')).toBe('updated');
    expect(cache.get('b')).toBe('2');
  });
});
