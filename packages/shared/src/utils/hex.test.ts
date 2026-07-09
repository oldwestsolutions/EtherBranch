import { describe, expect, it } from 'vitest';
import { hexToBigInt, isHex, padHex, toHex, utf8ToHex } from './hex.js';

describe('hex utils', () => {
  it('detects hex strings', () => {
    expect(isHex('0x00')).toBe(true);
    expect(isHex('0x')).toBe(true);
    expect(isHex('00')).toBe(false);
    expect(isHex(10)).toBe(false);
  });

  it('converts numbers and bigints to hex', () => {
    expect(toHex(255)).toBe('0xff');
    expect(toHex(0n)).toBe('0x0');
    expect(() => toHex(-1)).toThrow(RangeError);
  });

  it('round-trips via hexToBigInt', () => {
    expect(hexToBigInt(toHex(123456n))).toBe(123456n);
    expect(hexToBigInt('0x')).toBe(0n);
  });

  it('pads hex to a fixed length', () => {
    expect(padHex('0x1', 2)).toBe('0x0001');
    expect(() => padHex('0x123', 1)).toThrow(RangeError);
  });

  it('encodes utf-8 to hex', () => {
    expect(utf8ToHex('EB')).toBe('0x4542');
  });
});
