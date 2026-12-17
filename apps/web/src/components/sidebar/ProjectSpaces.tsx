import {
  CheckIcon,
  LayoutGridIcon,
  BriefcaseBusinessIcon,
  HouseIcon,
  InboxIcon,
  PlusIcon,
  EllipsisIcon,
  StarIcon,
  RocketIcon,
  HeartIcon,
  FolderIcon,
  CodeXmlIcon,
  GlobeIcon,
  ServerIcon,
  DatabaseIcon,
  SmartphoneIcon,
  MonitorIcon,
  Gamepad2Icon,
  MusicIcon,
  CameraIcon,
  PaletteIcon,
  BookOpenIcon,
  GraduationCapIcon,
  UsersIcon,
  Building2Icon,
  WrenchIcon,
  FlaskConicalIcon,
  LightbulbIcon,
  CoffeeIcon,
  CarIcon,
  PlaneIcon,
  ShoppingBagIcon,
  CloudIcon,
  LockIcon,
  ZapIcon,
  RotateCcwIcon,
} from "lucide-react";
import { SharedTooltipTrigger } from "../ui/shared-tooltip";
import { T, useGT } from "gt-react";
import { useState } from "react";
import {
  matchesSpace,
  initialSpaces,
  removeSpace,
  unassigned,
  type Space,
  type Spaces,
} from "./spaceModel";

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

const icons = [
  ["grid", "Grille", LayoutGridIcon],
  ["work", "Mallette", BriefcaseBusinessIcon],
  ["home", "Maison", HouseIcon],
  ["inbox", "Boîte de réception", InboxIcon],
  ["folder", "Dossier", FolderIcon],
  ["star", "Étoile", StarIcon],
  ["rocket", "Fusée", RocketIcon],
  ["heart", "Cœur", HeartIcon],
  ["code", "Code", CodeXmlIcon],
  ["web", "Web", GlobeIcon],
  ["server", "Serveur", ServerIcon],
  ["data", "Base de données", DatabaseIcon],
  ["phone", "Téléphone", SmartphoneIcon],
  ["monitor", "Écran", MonitorIcon],
  ["game", "Jeu", Gamepad2Icon],
  ["music", "Musique", MusicIcon],
  ["photo", "Photo", CameraIcon],
  ["palette", "Palette", PaletteIcon],
  ["book", "Livre", BookOpenIcon],
  ["study", "Études", GraduationCapIcon],
  ["team", "Équipe", UsersIcon],
  ["company", "Entreprise", Building2Icon],
  ["tools", "Outils", WrenchIcon],
  ["lab", "Labo", FlaskConicalIcon],
  ["idea", "Idée", LightbulbIcon],
  ["coffee", "Café", CoffeeIcon],
  ["car", "Voiture", CarIcon],
  ["plane", "Avion", PlaneIcon],
  ["shop", "Boutique", ShoppingBagIcon],
  ["cloud", "Cloud", CloudIcon],
  ["lock", "Cadenas", LockIcon],
  ["zap", "Éclair", ZapIcon],
] as const;
const choices = [["", "Par défaut", RotateCcwIcon], ...icons] as const;
const colors = [
  ["", "Couleur du thème", "inherit"],
  ["red", "Rouge", "light-dark(#b91c1c, #fca5a5)"],
  ["orange", "Orange", "light-dark(#c2410c, #fdba74)"],
  ["amber", "Ambre", "light-dark(#a16207, #fcd34d)"],
  ["lime", "Citron vert", "light-dark(#4d7c0f, #bef264)"],
  ["green", "Vert", "light-dark(#15803d, #86efac)"],
  ["teal", "Turquoise", "light-dark(#0f766e, #5eead4)"],
  ["cyan", "Cyan", "light-dark(#0e7490, #67e8f9)"],
  ["blue", "Bleu", "light-dark(#1d4ed8, #93c5fd)"],
  ["indigo", "Indigo", "light-dark(#4338ca, #a5b4fc)"],
  ["violet", "Violet", "light-dark(#7e22ce, #d8b4fe)"],
  ["pink", "Rose", "light-dark(#be185d, #f9a8d4)"],
  ["gray", "Gris", "light-dark(#475569, #cbd5e1)"],
] as const;
function iconColor(key?: string) {
  return colors.find(([id]) => id === key)?.[2];
}
function IconPicker({ value, initialColor }: { value: string; initialColor: string }) {
  const [color, setColor] = useState(initialColor);
  return (
    <>
      <div data-testid="space-color-picker" className="mt-2 flex flex-wrap gap-1">
        {colors.map(([key, label, paint]) => (
          <SharedTooltipTrigger
            key={key}
            label={label}
            render={
              <label className="relative inline-flex size-6 cursor-pointer items-center justify-center rounded-full has-checked:ring-1 has-checked:ring-inset has-checked:ring-sidebar-foreground focus-within:ring-2 focus-within:ring-inset focus-within:ring-primary" />
            }
          >
            <input
              type="radio"
              name="color"
              value={key}
              checked={color === key}
              onChange={() => setColor(key)}
              aria-label={label}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
            {key ? (
              <span
                className="pointer-events-none inline-flex size-4 items-center justify-center rounded-full"
                style={{ backgroundColor: paint }}
              >
                {color === key && (
                  <CheckIcon
                    aria-hidden
                    strokeWidth={3}
                    className="size-3"
                    style={{ color: "light-dark(white, black)" }}
                  />
                )}
              </span>
            ) : (
              <RotateCcwIcon aria-hidden className="pointer-events-none size-4" />
            )}
          </SharedTooltipTrigger>
        ))}
      </div>
      <div
        data-testid="space-icon-picker"
        className="my-2 grid max-h-40 grid-cols-[repeat(auto-fit,minmax(1.75rem,1fr))] gap-1 overflow-y-auto p-0.5"
      >
        {choices.map(([key, label, Icon]) => (
          <SharedTooltipTrigger
            key={key}
            label={label}
            render={
              <label className="relative flex h-7 cursor-pointer items-center justify-center rounded-md text-sidebar-muted-foreground hover:bg-sidebar-row-hover has-checked:bg-sidebar-row-active has-checked:text-sidebar-foreground has-checked:ring-1 has-checked:ring-inset has-checked:ring-primary focus-within:ring-inset focus-within:ring-2 focus-within:ring-primary" />
            }
          >
            <input
              type="radio"
              name="icon"
              value={key}
              aria-label={label}
              defaultChecked={key === value}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
            <Icon
              aria-hidden
              className="pointer-events-none size-4"
              style={{ color: iconColor(color) }}
            />
          </SharedTooltipTrigger>
        ))}
      </div>
    </>
  );
}
function SpaceIcon({ row }: { row: Space }) {
  const { id, name } = row;
  const fallback =
    id === ""
      ? "grid"
      : id === "pro"
        ? "work"
        : id === "perso"
          ? "home"
          : id === unassigned
            ? "inbox"
            : "";
  const Icon = icons.find(([key]) => key === (row.icon || fallback))?.[2];
  return Icon ? (
    <Icon
      aria-hidden
      className="size-4 pointer-events-none"
      style={{ color: iconColor(row.color) }}
    />
  ) : (
    <span
      aria-hidden
      className="pointer-events-none font-semibold"
      style={{ color: iconColor(row.color) }}
    >
      {Array.from(name).slice(0, 2).join("").toUpperCase()}
    </span>
  );
}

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
  const all: Space = {
    id: "",
    name: "Tous",
    collapsed: false,
    icon: state.allIcon ?? "",
    color: state.allColor ?? "",
  };
  const space = state.rows.find((row) => row.id === active) ?? all;
  const index = state.rows.indexOf(space);
  const fixed = !active || active === unassigned;
  function choose(id: string) {
    setEditing(null);
    onSwitch();
    select(id);
  }
  function update(patch: { name: string; icon: string; color: string }) {
    save({ ...state, rows: state.rows.map((row) => (row === space ? { ...row, ...patch } : row)) });
  }
  function move(delta: number) {
    const rows = [...state.rows];
    rows.splice(index, 1);
    rows.splice(index + delta, 0, space);
    save({ ...state, rows });
  }
  return (
    <div className="mx-1 mb-1 min-w-0 text-xs">
      <div className="flex min-w-0 flex-nowrap items-center gap-0.5 border-b border-sidebar-border pb-1">
        <div
          data-testid="space-tabs"
          className="flex min-w-0 flex-1 flex-nowrap items-center gap-0.5 overflow-x-auto [scrollbar-width:none]"
        >
          {[all, ...state.rows].map((row) => (
            <SharedTooltipTrigger
              key={row.id}
              label={row.name}
              side="bottom"
              render={
                <button
                  aria-label={row.name}
                  type="button"
                  aria-pressed={active === row.id}
                  className={`inline-flex h-7 w-8 shrink-0 items-center justify-center rounded-md transition-colors ${over === row.id ? "bg-primary/20 ring-1 ring-inset ring-primary" : active === row.id ? "bg-sidebar-row-active font-semibold text-sidebar-foreground ring-1 ring-inset ring-sidebar-border" : "text-sidebar-muted-foreground hover:bg-sidebar-row-hover"}`}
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
                />
              }
            >
              <SpaceIcon row={row} />
            </SharedTooltipTrigger>
          ))}
        </div>
        <button
          type="button"
          className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-sidebar-muted-foreground hover:bg-sidebar-row-hover"
          aria-label={gt`Créer un groupe`}
          onClick={() => setEditing(editing === "new" ? null : "new")}
        >
          <PlusIcon aria-hidden className="size-4" />
        </button>
        <button
          type="button"
          className="inline-flex size-6 shrink-0 items-center justify-center rounded-md text-sidebar-muted-foreground hover:bg-sidebar-row-hover"
          aria-label={gt`Gérer le groupe`}
          onClick={() => setEditing(editing ? null : "rename")}
        >
          <EllipsisIcon aria-hidden className="size-4" />
        </button>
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
            key={editing + active}
            className="p-2 text-xs"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const icon = String(data.get("icon") ?? "");
              const color = String(data.get("color") ?? "");
              const name = String(data.get("name") ?? space.name).trim();
              if (!name) return;
              if (editing === "rename" && !active)
                save({ ...state, allIcon: icon, allColor: color });
              else if (editing === "rename") update({ name, icon, color });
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
                      icon,
                      color,
                      collapsed: false,
                    },
                    ...state.rows.slice(-1),
                  ],
                });
              setEditing(null);
            }}
          >
            {(editing === "new" || !fixed) && (
              <input
                className="w-full rounded border p-1"
                name="name"
                aria-label={gt`Nom du groupe`}
                required
                maxLength={50}
                placeholder={gt`Nom du groupe`}
                defaultValue={editing === "rename" ? space.name : ""}
              />
            )}
            <IconPicker
              initialColor={editing === "rename" ? (space.color ?? "") : ""}
              value={editing === "rename" ? (space.icon ?? "") : ""}
            />
            <div className="flex justify-between mt-1">
              <button type="submit">
                <T>Valider</T>
              </button>
              <button type="button" onClick={() => setEditing(null)}>
                <T>Annuler</T>
              </button>
              {editing === "rename" && !fixed && (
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
