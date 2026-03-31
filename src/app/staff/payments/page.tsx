"use client";

import { useState } from "react";
import { payments, Payment } from "@/data/mockData";
import { CreditCardIcon } from "@/components/icons/Icons";

type FilterStatus = "all" | "paid" | "pending" | "overdue";

function StatusBadge({ status }: { status: Payment["status"] }) {
  const map: Record<Payment["status"], string> = {
    paid: "badge-success",
    pending: "badge-warning",
    overdue: "badge-danger",
  };
  return (
    <span className={`badge ${map[status]}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function PaymentsPage() {
  const [filter, setFilter] = useState<FilterStatus>("all");

  const filtered = payments.filter((p) => filter === "all" || p.status === filter);

  const totalRevenue = payments
    .filter((p) => p.status === "paid")
    .reduce((sum, p) => sum + p.amount, 0);
  const pendingCount = payments.filter((p) => p.status === "pending").length;
  const overdueCount = payments.filter((p) => p.status === "overdue").length;

  const filterTabs: { id: FilterStatus; label: string }[] = [
    { id: "all", label: "All" },
    { id: "paid", label: "Paid" },
    { id: "pending", label: "Pending" },
    { id: "overdue", label: "Overdue" },
  ];

  return (
    <div className="font-poppins space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="section-title">
          <span className="gradient-text">Payment Management</span>
        </h1>
        <p className="text-gray-500 mt-1 text-sm">Track revenue, pending fees and overdue accounts.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-green-50 border border-green-200 rounded-xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
            <CreditCardIcon className="w-6 h-6 text-green-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-green-700 uppercase tracking-wide">Total Revenue This Month</p>
            <p className="text-2xl font-bold text-green-800 mt-0.5">
              €{totalRevenue.toLocaleString("pt-PT", { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center flex-shrink-0">
            <CreditCardIcon className="w-6 h-6 text-yellow-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-yellow-700 uppercase tracking-wide">Pending Payments</p>
            <p className="text-2xl font-bold text-yellow-800 mt-0.5">{pendingCount}</p>
          </div>
        </div>

        <div className="bg-red-50 border border-red-200 rounded-xl p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
            <CreditCardIcon className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-red-700 uppercase tracking-wide">Overdue Payments</p>
            <p className="text-2xl font-bold text-red-800 mt-0.5">{overdueCount}</p>
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit flex-wrap">
        {filterTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
              filter === tab.id
                ? "bg-white text-primary-700 shadow-sm"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block card p-0 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-100">
          <thead className="bg-gray-50">
            <tr>
              <th className="table-header">Client</th>
              <th className="table-header">Plan</th>
              <th className="table-header">Amount</th>
              <th className="table-header">Due Date</th>
              <th className="table-header">Payment Date</th>
              <th className="table-header">Method</th>
              <th className="table-header">Status</th>
              <th className="table-header">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={8} className="table-cell text-center text-gray-400 py-10">
                  No payments found.
                </td>
              </tr>
            ) : (
              filtered.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="table-cell font-semibold text-primary-900">{p.clientName}</td>
                  <td className="table-cell">{p.plan}</td>
                  <td className="table-cell">
                    <span className="font-bold text-primary-900">€{p.amount.toFixed(2)}</span>
                  </td>
                  <td className="table-cell">{p.dueDate}</td>
                  <td className="table-cell">{p.date === "-" ? "—" : p.date}</td>
                  <td className="table-cell">{p.method === "-" ? "—" : p.method}</td>
                  <td className="table-cell">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="table-cell">
                    {(p.status === "pending" || p.status === "overdue") && (
                      <button className="text-xs font-semibold text-primary-600 hover:text-primary-700 bg-primary-50 hover:bg-primary-100 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap">
                        Send Reminder
                      </button>
                    )}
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
          <p className="text-center text-gray-400 py-10">No payments found.</p>
        ) : (
          filtered.map((p) => (
            <div key={p.id} className="card space-y-3">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-primary-900">{p.clientName}</p>
                <StatusBadge status={p.status} />
              </div>
              <div className="grid grid-cols-2 gap-y-2 text-sm text-gray-600">
                <div>
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Plan</span>
                  <p>{p.plan}</p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Amount</span>
                  <p className="font-bold text-primary-900">€{p.amount.toFixed(2)}</p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Due Date</span>
                  <p>{p.dueDate}</p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Payment Date</span>
                  <p>{p.date === "-" ? "—" : p.date}</p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wide">Method</span>
                  <p>{p.method === "-" ? "—" : p.method}</p>
                </div>
              </div>
              {(p.status === "pending" || p.status === "overdue") && (
                <div className="pt-2 border-t border-gray-100">
                  <button className="text-xs font-semibold text-primary-600 hover:text-primary-700 bg-primary-50 hover:bg-primary-100 px-3 py-1.5 rounded-lg transition-colors">
                    Send Reminder
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
