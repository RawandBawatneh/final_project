
import { expect } from "chai";
import { shuffleIndexes } from "../src/Shuffle.js";

describe("shuffleIndexes", () => {
  it("returns a permutation of the original indexes", () => {
    const arr = ["a", "b", "c", "d", "e"];
    const res = shuffleIndexes(arr);
    // same length
    expect(res).to.have.lengthOf(arr.length);
    // same set of elements 0..n-1
    const sorted = [...res].sort((a, b) => a - b);
    expect(sorted).to.eql([0, 1, 2, 3, 4]);
  });

  it("does not modify the original array", () => {
    const arr = [1, 2, 3];
    const copy = [...arr];
    shuffleIndexes(arr);
    expect(arr).to.eql(copy);
  });
});
