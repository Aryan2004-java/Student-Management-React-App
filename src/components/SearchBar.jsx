import { useEffect, useRef } from "react";

export default function SearchBar({ value, onChange, resultCount, totalCount }) {
  // useRef: holds a direct handle to the <input> DOM node so we can
  // focus it imperatively, without that focus action ever triggering
  // a re-render itself.
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  return (
    <div className="search-bar">
      <input
        ref={inputRef}
        type="text"
        placeholder="Search by name, ID, or grade..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <span className="search-count">
        {resultCount} / {totalCount}
      </span>
    </div>
  );
}
