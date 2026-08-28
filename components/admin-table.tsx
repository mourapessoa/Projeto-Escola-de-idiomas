"use client";

import { useState } from "react";

interface Column<T> {
  key: string;
  label: string;
  render?: (item: T) => React.ReactNode;
}

interface AdminTableProps<T> {
  columns: Column<T>[];
  data: T[];
  actions?: (item: T) => React.ReactNode;
  searchPlaceholder?: string;
  searchKey?: string;
  filters?: {
    key: string;
    label: string;
    options: { value: string; label: string }[];
  }[];
  emptyMessage?: string;
}

export default function AdminTable<T extends Record<string, unknown>>({
  columns,
  data,
  actions,
  searchPlaceholder = "Buscar...",
  searchKey,
  filters,
  emptyMessage = "Nenhum item encontrado",
}: AdminTableProps<T>) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<Record<string, string>>({});

  let filtered = data;

  if (search && searchKey) {
    filtered = filtered.filter((item) =>
      String(item[searchKey]).toLowerCase().includes(search.toLowerCase())
    );
  }

  if (filters) {
    for (const filter of filters) {
      const value = activeFilter[filter.key];
      if (value) {
        filtered = filtered.filter(
          (item) => String(item[filter.key]) === value
        );
      }
    }
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        {searchKey && (
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 min-h-11 border border-border rounded-lg bg-white dark:bg-gray-800 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary text-sm flex-1"
          />
        )}
        {filters?.map((filter) => (
          <select
            key={filter.key}
            value={activeFilter[filter.key] || ""}
            onChange={(e) =>
              setActiveFilter((prev) => ({
                ...prev,
                [filter.key]: e.target.value,
              }))
            }
            className="px-3 py-2 min-h-11 border border-border rounded-lg bg-white dark:bg-gray-800 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="">{filter.label}</option>
            {filter.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-muted">{emptyMessage}</div>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className="text-left py-3 px-4 font-medium text-muted"
                    >
                      {col.label}
                    </th>
                  ))}
                  {actions && (
                    <th className="text-right py-3 px-4 font-medium text-muted">
                      Ações
                    </th>
                  )}
                </tr>
              </thead>
              <tbody>
                {filtered.map((item, i) => (
                  <tr
                    key={i}
                    className="border-b border-border hover:bg-surface-hover transition-colors"
                  >
                    {columns.map((col) => (
                      <td key={col.key} className="py-3 px-4">
                        {col.render
                          ? col.render(item)
                          : String(item[col.key] ?? "")}
                      </td>
                    ))}
                    {actions && (
                      <td className="py-3 px-4 text-right">{actions(item)}</td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {filtered.map((item, i) => (
              <div
                key={i}
                className="bg-white dark:bg-gray-900 border border-border rounded-xl p-4"
              >
                {columns.map((col) => (
                  <div key={col.key} className="mb-2 last:mb-0">
                    <span className="text-xs text-muted">{col.label}: </span>
                    <span className="text-sm text-foreground">
                      {col.render
                        ? col.render(item)
                        : String(item[col.key] ?? "")}
                    </span>
                  </div>
                ))}
                {actions && (
                  <div className="mt-3 pt-3 border-t border-border flex justify-end">
                    {actions(item)}
                  </div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
