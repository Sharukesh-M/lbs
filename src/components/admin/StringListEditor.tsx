"use client";

import * as React from "react";
import { ArrowDown, ArrowUp, Plus, X } from "lucide-react";

/**
 * Allows adding, removing, and reordering string items (capabilities, tech stack tags)
 * visually without requiring raw JSON editing.
 */
export function StringListEditor({
  label,
  items,
  onChange,
  placeholder = "Add item...",
  addButtonLabel = "Add",
}: {
  label: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  addButtonLabel?: string;
}) {
  const [draft, setDraft] = React.useState("");

  const addItem = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    if (!items.includes(trimmed)) {
      onChange([...items, trimmed]);
    }
    setDraft("");
  };

  const removeItem = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= items.length) return;
    const copy = [...items];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    onChange(copy);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-[0.08em] text-gunmetal">
        {label}
      </label>

      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addItem();
            }
          }}
          placeholder={placeholder}
          className="min-h-10 flex-1 rounded-xl border border-border-subtle bg-white px-3 text-sm text-gunmetal outline-none focus:border-plum-wine"
        />
        <button
          type="button"
          onClick={addItem}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-buttercream px-3.5 text-sm font-medium text-plum-wine hover:bg-plum-wine hover:text-white cursor-pointer transition-colors"
        >
          <Plus className="h-4 w-4" />
          {addButtonLabel}
        </button>
      </div>

      {items.length > 0 ? (
        <ul className="space-y-1.5 pt-1">
          {items.map((item, idx) => (
            <li
              key={`${item}-${idx}`}
              className="flex items-center justify-between gap-2 rounded-xl border border-border-subtle bg-buttercream-soft/45 px-3 py-2 text-sm text-gunmetal"
            >
              <span className="truncate">{item}</span>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveItem(idx, -1)}
                  disabled={idx === 0}
                  aria-label="Move up"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-gunmetal-muted hover:bg-white cursor-pointer disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, 1)}
                  disabled={idx === items.length - 1}
                  aria-label="Move down"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-gunmetal-muted hover:bg-white cursor-pointer disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(idx)}
                  aria-label={`Remove ${item}`}
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="font-mono text-[11px] text-gunmetal-muted">
          No items added yet.
        </p>
      )}
    </div>
  );
}
