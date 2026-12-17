import { T, useGT } from "gt-react";
import { useState } from "react";
import { matchesSpace, initialSpaces, removeSpace, unassigned, type Spaces } from "./spaceModel";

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
  const [selected, setSelected] = useState(() => localStorage.getItem(storageKey + ".tab") ?? "");
  const active = state.rows.some((row) => row.id === selected) ? selected : "";
  function select(id: string) {
    localStorage.setItem(storageKey + ".tab", id);
    setSelected(id);
  }
  function matches(key: string) {
    return matchesSpace(state, active, key);
  }
  return { state, save, assign, active, select, matches };
}

const all = { id: "", name: "Tous", collapsed: false };
export function SpaceTabs({
  model,
  onSwitch,
}: {
  model: ReturnType<typeof useSpaces>;
  onSwitch: () => void;
}) {
  const gt = useGT();
  const { state, save, assign, active, select } = model;
  const [editing, setEditing] = useState<"new" | "rename" | "delete" | null>(null);
  const [over, setOver] = useState<string | null>(null);
  const space = state.rows.find((row) => row.id === active) ?? all;
  const index = state.rows.indexOf(space);
  const fixed = !active || active === unassigned;
  function choose(id: string) {
    setEditing(null);
    onSwitch();
    select(id);
  }
  function update(patch: { name: string }) {
    save({ ...state, rows: state.rows.map((row) => (row === space ? { ...row, ...patch } : row)) });
  }
  function move(delta: number) {
    const rows = [...state.rows];
    rows.splice(index, 1);
    rows.splice(index + delta, 0, space);
    save({ ...state, rows });
  }
  return (
    <div className="mx-1 mb-1 text-xs">
      <div className="flex flex-wrap items-center gap-0.5 border-b border-sidebar-border pb-1">
        {[all, ...state.rows].map((row) => (
          <button
            key={row.id}
            type="button"
            aria-pressed={active === row.id}
            className={`max-w-full truncate rounded-md px-2 py-1 transition-colors ${over === row.id ? "bg-primary/20 ring-1 ring-primary" : active === row.id ? "bg-sidebar-row-active font-semibold text-sidebar-foreground ring-1 ring-inset ring-sidebar-border" : "text-sidebar-muted-foreground hover:bg-sidebar-row-hover"}`}
            onClick={() => choose(row.id)}
            onDragOver={(e) => {
              if (row.id && e.dataTransfer.types.includes(projectMime)) {
                e.preventDefault();
                e.stopPropagation();
                setOver(row.id);
              }
            }}
            onDragLeave={() => setOver(null)}
            onDrop={(e) => {
              setOver(null);
              const key = e.dataTransfer.getData(projectMime);
              if (key && row.id) {
                e.preventDefault();
                e.stopPropagation();
                assign(key, row.id);
              }
            }}
          >
            {row.name}
          </button>
        ))}
        <button
          type="button"
          className="px-1"
          aria-label={gt`Créer un groupe`}
          onClick={() => setEditing(editing === "new" ? null : "new")}
        >
          ＋
        </button>
        {!fixed && (
          <button
            type="button"
            className="px-1"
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
            <button
              onClick={() => {
                save(removeSpace(state, space.id));
                choose("");
              }}
            >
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
    </div>
  );
}
