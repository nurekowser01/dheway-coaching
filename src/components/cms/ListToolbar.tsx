"use client";

type Props = {
  editing?: boolean;
  label?: string;
  onAdd?: () => void;
  onRemove?: () => void;
  onMoveUp?: () => void;
  onMoveDown?: () => void;
  canRemove?: boolean;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
};

export function ListToolbar({
  editing = false,
  label = "Add item",
  onAdd,
  onRemove,
  onMoveUp,
  onMoveDown,
  canRemove = true,
  canMoveUp = false,
  canMoveDown = false,
}: Props) {
  if (!editing) return null;

  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {onAdd ? (
        <button
          type="button"
          onClick={onAdd}
          className="rounded border border-sage/40 bg-white px-2 py-1 text-[11px] font-medium tracking-wide text-sage uppercase"
        >
          {label}
        </button>
      ) : null}
      {onMoveUp ? (
        <button
          type="button"
          disabled={!canMoveUp}
          onClick={onMoveUp}
          className="rounded border border-ink/15 bg-white px-2 py-1 text-[11px] text-ink disabled:opacity-30"
        >
          Up
        </button>
      ) : null}
      {onMoveDown ? (
        <button
          type="button"
          disabled={!canMoveDown}
          onClick={onMoveDown}
          className="rounded border border-ink/15 bg-white px-2 py-1 text-[11px] text-ink disabled:opacity-30"
        >
          Down
        </button>
      ) : null}
      {onRemove ? (
        <button
          type="button"
          disabled={!canRemove}
          onClick={() => {
            if (confirm("Delete this item?")) onRemove();
          }}
          className="rounded border border-red-200 bg-white px-2 py-1 text-[11px] text-red-700 disabled:opacity-30"
        >
          Delete
        </button>
      ) : null}
    </div>
  );
}

export function SectionEditBadge({
  editing,
  label,
}: {
  editing?: boolean;
  label: string;
}) {
  if (!editing) return null;
  return (
    <span className="mb-2 inline-block rounded bg-sage/15 px-2 py-0.5 text-[10px] font-semibold tracking-[0.16em] text-sage uppercase">
      {label}
    </span>
  );
}
