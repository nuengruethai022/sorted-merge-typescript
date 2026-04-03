import { merge } from "./merge";

describe("merge", () => {
  test("merges three non-empty collections with distinct values", () => {
    const c1 = [9, 7, 5, 3, 1]; // descending
    const c2 = [0, 2, 4, 6]; // ascending
    const c3 = [1, 3, 5, 7]; // ascending

    const result = merge(c1, c2, c3);

    expect(result).toEqual([0, 1, 1, 2, 3, 3, 4, 5, 5, 6, 7, 7, 9]);
  });

  test("handles empty first collection", () => {
    const c1: number[] = []; // descending (empty)
    const c2 = [1, 3, 5]; // ascending
    const c3 = [2, 4, 6]; // ascending

    const result = merge(c1, c2, c3);

    expect(result).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("handles empty second collection", () => {
    const c1 = [5, 3, 1]; // descending
    const c2: number[] = []; // ascending (empty)
    const c3 = [0, 2, 4, 6]; // ascending

    const result = merge(c1, c2, c3);

    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });

  test("handles empty third collection", () => {
    const c1 = [5, 4, 1]; // descending
    const c2 = [0, 2, 3, 6]; // ascending
    const c3: number[] = []; // ascending (empty)

    const result = merge(c1, c2, c3);

    expect(result).toEqual([0, 1, 2, 3, 4, 5, 6]);
  });

  test("handles all empty collections", () => {
    const result = merge([], [], []);
    expect(result).toEqual([]);
  });

  test("handles negative numbers and duplicates", () => {
    const c1 = [5, 0, -3, -10]; // descending
    const c2 = [-10, -5, 0, 10]; // ascending
    const c3 = [-2, 0, 3]; // ascending

    const result = merge(c1, c2, c3);

    expect(result).toEqual([
      -10, -10, -5, -3, -2, 0, 0, 0, 3, 5, 10,
    ]);
  });

  test("handles very small arrays (length 1)", () => {
    const c1 = [3]; // descending
    const c2 = [1]; // ascending
    const c3 = [2]; // ascending

    const result = merge(c1, c2, c3);

    expect(result).toEqual([1, 2, 3]);
  });
});

