import { T, useGT } from "gt-react";
import { useState } from "react";
import { initialSpaces, removeSpace, unassigned, type Space, type Spaces } from "./spaceModel";

const storageKey = "atelier.project-spaces.v1";
export const projectMime = "application/x-atelier-project";
export function useSpaces() {
  const [state, setState] = useState<Spaces>(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey) ?? "null") as Spaces | null;
      if (parsed?.rows.some((row) => row.id === unassigned) && parsed.assignments) return parsed;
    } catch {
      return initialSpaces;
    }
    return initialSpaces;
  });
  function save(next: Spaces) {
    localStorage.setItem(storageKey, JSON.stringify(next));
    setState(next);
  }
  function assign(key: string, id: string) {
    if (key && state.rows.some((row) => row.id === id))
      save({ ...state, assignments: { ...state.assignments, [key]: id } });
  }
  return { state, save, assign };
}

export function SpaceHeader({
  space,
  count,
  model,
}: {
  space: Space;
  count: number;
  model: ReturnType<typeof useSpaces>;
}) {
  const gt = useGT();
  const { state, save, assign } = model;
  const [editing, setEditing] = useState<"new" | "rename" | "delete" | null>(null);
  const [over, setOver] = useState(false);
  const index = state.rows.indexOf(space);
  const fixed = space.id === unassigned;
  function update(patch: Partial<Space>) {
    save({ ...state, rows: state.rows.map((row) => (row === space ? { ...row, ...patch } : row)) });
  }
  function move(delta: number) {
    const rows = [...state.rows];
    rows.splice(index, 1);
    rows.splice(index + delta, 0, space);
    save({ ...state, rows });
  }
  return (
    <li className="list-none mt-3 mb-1">
      <div
        className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs ${over ? "bg-primary/20" : "bg-muted/60"}`}
        onDragOver={(e) => {
          if (e.dataTransfer.types.includes(projectMime)) {
            e.preventDefault();
            e.stopPropagation();
            setOver(true);
          }
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          setOver(false);
          const key = e.dataTransfer.getData(projectMime);
          if (key) {
            e.preventDefault();
            e.stopPropagation();
            assign(key, space.id);
          }
        }}
      >
        <button
          type="button"
          className="flex-1 truncate text-left font-semibold"
          aria-expanded={!space.collapsed}
          onClick={() => update({ collapsed: !space.collapsed })}
        >
          {space.collapsed ? "▸" : "▾"} {space.name} <span className="opacity-60">{count}</span>
        </button>
        {index === 0 && (
          <button type="button" aria-label={gt`Créer un groupe`} onClick={() => setEditing("new")}>
            ＋
          </button>
        )}
        {!fixed && (
          <button
            type="button"
            aria-label={gt`Gérer le groupe`}
            onClick={() => setEditing(editing ? null : "rename")}
          >
            •••
          </button>
        )}
      </div>
      {editing === "delete" ? (
        <div className="p-2 text-xs">
          <T>Replacer les projets dans Sans groupe ?</T>
          <div className="flex justify-between">
            <button onClick={() => save(removeSpace(state, space.id))}>
              <T>Supprimer</T>
            </button>
            <button onClick={() => setEditing(null)}>
              <T>Annuler</T>
            </button>
          </div>
        </div>
      ) : (
        editing && (
          <form
            className="p-2 text-xs"
            onSubmit={(e) => {
              e.preventDefault();
              const name = String(new FormData(e.currentTarget).get("name")).trim();
              if (!name) return;
              if (editing === "rename") update({ name });
              else
                save({
                  ...state,
                  rows: [
                    ...state.rows.slice(0, -1),
                    {
                      id:
                        "space-" +
                        (Math.max(
                          0,
                          ...state.rows.map((row) => Number(row.id.split("-")[1]) || 0),
                        ) +
                          1),
                      name,
                      collapsed: false,
                    },
                    ...state.rows.slice(-1),
                  ],
                });
              setEditing(null);
            }}
          >
            <input
              key={editing}
              className="w-full rounded border p-1"
              name="name"
              aria-label={gt`Nom du groupe`}
              required
              maxLength={50}
              placeholder={gt`Nom du groupe`}
              defaultValue={editing === "rename" ? space.name : ""}
            />
            <div className="flex justify-between mt-1">
              <button type="submit">
                <T>Valider</T>
              </button>
              <button type="button" onClick={() => setEditing(null)}>
                <T>Annuler</T>
              </button>
              {editing === "rename" && (
                <>
                  {index > 0 && (
                    <button type="button" aria-label={gt`Monter`} onClick={() => move(-1)}>
                      ↑
                    </button>
                  )}
                  {index < state.rows.length - 2 && (
                    <button type="button" aria-label={gt`Descendre`} onClick={() => move(1)}>
                      ↓
                    </button>
                  )}
                  <button type="button" onClick={() => setEditing("delete")}>
                    <T>Supprimer</T>
                  </button>
                </>
              )}
            </div>
          </form>
        )
      )}
    </li>
  );
}
