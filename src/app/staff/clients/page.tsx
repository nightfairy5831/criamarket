"use client";

import { useState } from "react";
import { clients, Client } from "@/data/mockData";
import { SearchIcon, EyeIcon, EditIcon } from "@/components/icons/Icons";

type FilterStatus = "all" | "active" | "inactive" | "pending";

function StatusBadge({ status }: { status: Client["status"] }) {
  const map: Record<Client["status"], string> = {
    active: "badge-success",
    inactive: "badge-danger",
    pending: "badge-warning",
  };
  return (
    <span className={`badge ${map[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function ClientsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterStatus>("all");

  const filtered = clients.filter((c) => {
    const matchesFilter = filter === "all" || c.status === filter;
    const q = search.toLowerCase();
    const matchesSearch =
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.includes(q);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="font-poppins space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="section-title">
          <span className="gradient-text">Client Management</span>
        </h1>
        <p className="text-gray-500 mt-1 text-sm">Manage and track all your gym members.</p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search clients by name, email or phone…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9"
          />
        </div>

        {/* Filter dropdown */}
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as FilterStatus)}
          className="input-field sm:w-44"
        >
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Count */}
      <p className="text-sm text-gray-500">
        Showing <span className="font-semibold text-primary-700">{filtered.length}</span> client
        {filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Desktop table */}
      <div className="hidden md:block card p-0 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100">
          <thead className="bg-gray-50">
            <tr>
              <th className="table-header">Client</th>
              <th className="table-header">Phone</th>
              <th className="table-header">Plan</th>
              <th className="table-header">Status</th>
              <th className="table-header">Next Session</th>
              <th className="table-header">Assigned PT</th>
              <th className="table-header">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7} className="table-cell text-center text-gray-400 py-10">
                  No clients found.
                </td>
              </tr>
            ) : (
              filtered.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50 transition-colors">
                  <td className="table-cell">
                    <div className="flex items-center gap-3">
                      <img
                        src={c.avatar}
                        alt={c.name}
                        className="w-9 h-9 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-semibold text-primary-900 truncate">{c.name}</p>
                        <p className="text-xs text-gray-400 truncate">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="table-cell">{c.phone}</td>
                  <td className="table-cell">
                    <span className="font-medium text-primary-700">{c.plan}</span>
                  </td>
                  <td className="table-cell">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="table-cell text-gray-600">{c.nextSession}</td>
                  <td className="table-cell">{c.assignedPT}</td>
                  <td className="table-cell">
                    <div className="flex items-center gap-2">
                      <button
                        className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"
                        title="View"
                      >
                        <EyeIcon className="w-4 h-4" />
                      </button>
                      <button
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-600 transition-colors"
                        title="Edit"
                      >
                        <EditIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile card layout */}
      <div className="md:hidden space-y-4">
        {filtered.length === 0 ? (
          <p className="text-center text-gray-400 py-10">No clients found.</p>
        ) : (
          filtered.map((c) => (
            <div key={c.id} className="card">
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={c.avatar}
                  alt={c.name}
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-primary-900 truncate">{c.name}</p>
                  <p className="text-xs text-gray-400 truncate">{c.email}</p>
                </div>
                <StatusBadge status={c.status} />
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-sm text-gray-600">
                <div>
                  <span className="font-medium text-gray-400 text-xs uppercase tracking-wide">Phone</span>
                  <p>{c.phone}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-400 text-xs uppercase tracking-wide">Plan</span>
                  <p className="font-semibold text-primary-700">{c.plan}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-400 text-xs uppercase tracking-wide">Next Session</span>
                  <p>{c.nextSession}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-400 text-xs uppercase tracking-wide">Assigned PT</span>
                  <p>{c.assignedPT}</p>
                </div>
              </div>
              <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                <button className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700 font-medium">
                  <EyeIcon className="w-4 h-4" />
                  View
                </button>
                <button className="flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-700 font-medium ml-4">
                  <EditIcon className="w-4 h-4" />
                  Edit
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
