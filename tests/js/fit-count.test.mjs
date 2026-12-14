import test from 'node:test';
import assert from 'node:assert/strict';
import {fitSize} from '../../resources/js/app/fit-count.mjs';

// a text whose width is chars * size * 0.5 in a box of `box` px
const fitsIn = (chars, box) => (size) => chars * size * 0.5 <= box;

test('keeps the stylesheet size when the number fits', () => {
    assert.equal(fitSize(44, fitsIn(8, 300)), 44);
});

test('shrinks a long balance until it fits on one line', () => {
    // "Đ 10,913,789.83" = 15 chars in a 200 px box: 15 * s * .5 <= 200 -> s <= 26.67
    assert.equal(fitSize(44, fitsIn(15, 200)), 26);
});

test('never goes below the minimum', () => {
    assert.equal(fitSize(44, fitsIn(200, 50), 12), 12);
});

test('integer steps from a fractional stylesheet size', () => {
    assert.equal(fitSize(30.5, () => true), 30);
});
