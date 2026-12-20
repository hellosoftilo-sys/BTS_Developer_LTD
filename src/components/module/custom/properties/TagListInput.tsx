"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";

export interface TagListInputProps {
  label: string;
  values: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  required?: boolean;
}

export function TagListInput({
  label,
  values,
  onChange,
  placeholder = "Type a feature and press Enter...",
  required,
}: TagListInputProps) {
  const [draft, setDraft] = useState("");

  const addTags = (raw: string) => {
    const incoming = raw
      .split(/[\n,]/)
      .map((item) => item.trim())
      .filter(Boolean);
    if (incoming.length === 0) return;
    const existingSet = new Set(values);
    const merged = [...values];
    for (const tag of incoming) {
      if (!existingSet.has(tag)) {
        existingSet.add(tag);
        merged.push(tag);
      }
    }
    onChange(merged);
    setDraft("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTags(draft);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-slate-700">
        {label}
        {required && (
          <span className="ml-0.5 text-[#C81E2B]" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B1648] focus:outline-none focus:ring-2 focus:ring-[#0B1648]/20"
        />
        <button
          type="button"
          onClick={() => addTags(draft)}
          disabled={!draft.trim()}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-[#0B1648] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Plus className="h-3.5 w-3.5" />
          Add
        </button>
      </div>

      {values.length > 0 ? (
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {values.map((tag, idx) => (
            <span
              key={`${tag}-${idx}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-[#0B1648]"
            >
              <span>{tag}</span>
              <button
                type="button"
                onClick={() => onChange(values.filter((_, i) => i !== idx))}
                aria-label={`Remove ${tag}`}
                className="rounded p-0.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-[#C81E2B]"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      ) : (
        <p className="text-xs text-slate-400">No items added yet.</p>
      )}
    </div>
  );
}
