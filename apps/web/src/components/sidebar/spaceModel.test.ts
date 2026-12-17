import { expect, test } from "vite-plus/test";
import { groupFolders, initialSpaces, removeSpace, unassigned } from "./spaceModel";
const folders = ["a", "b", "c", "d"].map((projectKey) => ({ group: { projectKey } }));
const state = { ...initialSpaces, assignments: { a: "pro", b: "perso", c: "pro", d: "unknown" } };
test("grouping preserves project order and keeps unmatched projects visible", () => {
  expect(groupFolders(state, folders).map((bucket) => bucket.folders)).toEqual([
    [folders[0], folders[2]],
    [folders[1]],
    [folders[3]],
  ]);
});
test("removing a space keeps all projects", () => {
  const next = removeSpace(state, "pro");
  expect(next.assignments).toEqual({ b: "perso", d: "unknown" });
  expect(groupFolders(next, folders).map((bucket) => bucket.folders)).toEqual([
    [folders[1]],
    [folders[0], folders[2], folders[3]],
  ]);
  expect(removeSpace(next, unassigned)).toBe(next);
});
