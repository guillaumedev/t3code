export type Space = { id: string; name: string; icon?: string; color?: string; collapsed: boolean };
export type Spaces = {
  allIcon?: string;
  allColor?: string;
  rows: Space[];
  assignments: Record<string, string>;
};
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
    ...state,
    rows: state.rows.filter((row) => row.id !== id),
    assignments: Object.fromEntries(
      Object.entries(state.assignments).filter(([, value]) => value !== id),
    ),
  };
}

export function matchesSpace(state: Spaces, active: string, key: string) {
  const target = state.assignments[key];
  return (
    !active ||
    active === (target && state.rows.some((row) => row.id === target) ? target : unassigned)
  );
}
