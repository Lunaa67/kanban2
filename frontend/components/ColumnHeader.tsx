"use client";

import { useEffect, useRef, useState } from "react";

type ColumnHeaderProps = {
  title: string;
  onRename: (title: string) => void;
};

export function ColumnHeader({ title, onRename }: ColumnHeaderProps) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(title);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setValue(title);
  }, [title]);

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  function commit() {
    const next = value.trim() || title;
    setValue(next);
    onRename(next);
    setEditing(false);
  }

  if (editing) {
    return (
      <input
        ref={inputRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Enter") commit();
          if (e.key === "Escape") {
            setValue(title);
            setEditing(false);
          }
        }}
        className="w-full rounded border border-blue-primary/40 bg-white px-2 py-1 text-sm font-semibold text-dark-navy outline-none focus:border-blue-primary"
        aria-label="Column title"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setEditing(true)}
      className="w-full text-left text-sm font-semibold tracking-wide text-dark-navy hover:text-blue-primary"
    >
      {title}
    </button>
  );
}
