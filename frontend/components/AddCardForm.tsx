"use client";

import { FormEvent, useState } from "react";

type AddCardFormProps = {
  onAdd: (title: string, details: string) => void;
};

export function AddCardForm({ onAdd }: AddCardFormProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title, details);
    setTitle("");
    setDetails("");
    setOpen(false);
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="mt-2 w-full rounded-lg border border-dashed border-card-border py-2 text-sm text-gray-text transition hover:border-blue-primary hover:text-blue-primary"
      >
        + Add card
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-2 space-y-2 rounded-lg border border-card-border bg-surface p-3">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Title"
        className="w-full rounded border border-card-border px-2 py-1.5 text-sm text-dark-navy outline-none focus:border-blue-primary"
        aria-label="Card title"
        autoFocus
      />
      <textarea
        value={details}
        onChange={(e) => setDetails(e.target.value)}
        placeholder="Details"
        rows={2}
        className="w-full resize-none rounded border border-card-border px-2 py-1.5 text-sm text-dark-navy outline-none focus:border-blue-primary"
        aria-label="Card details"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded bg-purple-secondary px-3 py-1.5 text-sm font-medium text-white hover:opacity-90"
        >
          Add
        </button>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setTitle("");
            setDetails("");
          }}
          className="rounded px-3 py-1.5 text-sm text-gray-text hover:text-dark-navy"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
