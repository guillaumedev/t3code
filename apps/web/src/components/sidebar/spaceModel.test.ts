import { expect, test } from "vite-plus/test";
import { matchesSpace, initialSpaces, removeSpace, unassigned } from "./spaceModel";
const projects = ["a", "b", "c", "d", "e"];
const state = { ...initialSpaces, assignments: { a: "pro", b: "perso", c: "pro", d: "unknown" } };
test("tabs keep project order and include unmatched projects", () => {
  expect(projects.filter((key) => matchesSpace(state, "", key))).toEqual(projects);
  expect(projects.filter((key) => matchesSpace(state, "pro", key))).toEqual(["a", "c"]);
  expect(projects.filter((key) => matchesSpace(state, unassigned, key))).toEqual(["d", "e"]);
});
test("removing a tab keeps all projects", () => {
  const next = removeSpace(state, "pro");
  expect(next.assignments).toEqual({ b: "perso", d: "unknown" });
  expect(projects.filter((key) => matchesSpace(next, unassigned, key))).toEqual([
    "a",
    "c",
    "d",
    "e",
  ]);
  expect(removeSpace(next, unassigned)).toBe(next);
});
