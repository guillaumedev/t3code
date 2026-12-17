export type Space = { id: string; name: string; collapsed: boolean };
export type Spaces = { rows: Space[]; assignments: Record<string, string> };
export const unassigned = "none";
export const initialSpaces: Spaces = {
  rows: [
    { id: "pro", name: "Pro", collapsed: false },
    { id: "perso", name: "Perso", collapsed: false },
    { id: unassigned, name: "Sans groupe", collapsed: false },
  ],
  assignments: {},
};

export function removeSpace(state: Spaces, id: string): Spaces {
  if (id === unassigned) return state;
  return {
    rows: state.rows.filter((row) => row.id !== id),
    assignments: Object.fromEntries(
      Object.entries(state.assignments).filter(([, value]) => value !== id),
    ),
  };
}

export function groupFolders<T extends { group: { projectKey: string } }>(
  state: Spaces,
  folders: readonly T[],
) {
  const buckets = new Map(state.rows.map((row) => [row.id, [] as T[]]));
  for (const folder of folders) {
    const target = state.assignments[folder.group.projectKey];
    ((target && buckets.get(target)) || buckets.get(unassigned))?.push(folder);
  }
  return state.rows.map((row) => ({ row, folders: buckets.get(row.id) ?? [] }));
}
