"use client";

import { useState } from "react";
import { trainingPlans } from "@/data/mockData";
import { ChevronDownIcon, CheckIcon } from "@/components/icons/Icons";

const TODAY = "2026-03-31";

function getWeekRange() {
  const today = new Date(TODAY + "T00:00:00");
  const dayOfWeek = today.getDay(); // 0=Sun
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((dayOfWeek + 6) % 7));
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return { monday, sunday };
}

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

function getCardBorder(day: { date: string; completed: boolean }) {
  if (day.completed) return "border-l-4 border-l-green-500";
  if (day.date === TODAY) return "border-l-4 border-l-blue-500";
  return "border-l-4 border-l-gray-300";
}

function getTypeBadgeClass(type: string) {
  const lower = type.toLowerCase();
  if (lower.includes("chest") || lower.includes("push")) return "badge-danger";
  if (lower.includes("back") || lower.includes("pull")) return "badge-info";
  if (lower.includes("leg")) return "badge bg-purple-100 text-purple-800";
  if (lower.includes("shoulder") || lower.includes("abs") || lower.includes("core"))
    return "badge bg-yellow-100 text-yellow-800";
  if (lower.includes("rest") || lower.includes("recovery"))
    return "badge bg-gray-100 text-gray-600";
  if (lower.includes("full")) return "badge bg-orange-100 text-orange-800";
  return "badge-info";
}

export default function TrainingPage() {
  const [activeTab, setActiveTab] = useState<"week" | "all">("week");
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const { monday, sunday } = getWeekRange();

  const thisWeekPlans = trainingPlans.filter((d) => {
    const date = new Date(d.date + "T00:00:00");
    return date >= monday && date <= sunday;
  });

  const displayedPlans = activeTab === "week" ? thisWeekPlans : trainingPlans;

  function toggleExpand(id: string) {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }

  return (
    <div className="font-poppins space-y-6">
      {/* Page title */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-primary-900">
          My <span className="gradient-text">Training Plans</span>
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Track your workouts and stay on top of your progress.
        </p>
      </div>

      {/* Toggle tabs */}
      <div className="flex gap-2 bg-gray-100 rounded-xl p-1 w-fit">
        <button
          type="button"
          onClick={() => setActiveTab("week")}
          className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
            activeTab === "week"
              ? "bg-white text-primary-700 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          This Week
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("all")}
          className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
            activeTab === "all"
              ? "bg-white text-primary-700 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          All Plans
        </button>
      </div>

      {/* Training Cards */}
      {displayedPlans.length === 0 ? (
        <div className="card text-center py-12">
          <p className="text-gray-500">No training plans for this week yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {displayedPlans.map((day) => {
            const isExpanded = expandedIds.has(day.id);
            const isToday = day.date === TODAY;

            return (
              <div
                key={day.id}
                className={`bg-white rounded-xl shadow-md overflow-hidden ${getCardBorder(day)}`}
              >
                {/* Card Header */}
                <button
                  type="button"
                  onClick={() => toggleExpand(day.id)}
                  className="w-full text-left"
                >
                  <div className="p-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      {/* Date badge */}
                      <div
                        className={`flex-shrink-0 text-center px-3 py-2 rounded-lg ${
                          isToday
                            ? "bg-blue-500 text-white"
                            : day.completed
                            ? "bg-green-50 text-green-700"
                            : "bg-gray-50 text-gray-600"
                        }`}
                      >
                        <p className="text-xs font-semibold uppercase tracking-wide">
                          {new Date(day.date + "T00:00:00").toLocaleDateString(
                            "en-GB",
                            { weekday: "short" }
                          )}
                        </p>
                        <p className="text-xl font-bold leading-tight">
                          {new Date(day.date + "T00:00:00").getDate()}
                        </p>
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          {isToday && (
                            <span className="badge bg-blue-100 text-blue-700">
                              Today
                            </span>
                          )}
                          <span className={getTypeBadgeClass(day.type)}>
                            {day.type}
                          </span>
                        </div>
                        <p className="text-base font-bold text-primary-900 truncate">
                          {day.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-0.5">
                          {formatDate(day.date)} ·{" "}
                          {day.exercises.length} exercises
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      {day.completed ? (
                        <span className="badge-success flex items-center gap-1">
                          <CheckIcon className="w-3 h-3" />
                          Completed
                        </span>
                      ) : (
                        <span className="badge-warning">Upcoming</span>
                      )}
                      <ChevronDownIcon
                        className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </div>
                </button>

                {/* Expandable Exercise List */}
                {isExpanded && (
                  <div className="border-t border-gray-100 px-5 pb-5 pt-4">
                    <div className="space-y-2 mb-4">
                      {/* Table header */}
                      <div className="grid grid-cols-4 gap-2 px-3 py-1.5 bg-gray-50 rounded-lg">
                        <span className="text-xs font-semibold text-gray-500 uppercase col-span-2">
                          Exercise
                        </span>
                        <span className="text-xs font-semibold text-gray-500 uppercase text-center">
                          Sets × Reps
                        </span>
                        <span className="text-xs font-semibold text-gray-500 uppercase text-center">
                          Rest
                        </span>
                      </div>
                      {day.exercises.map((ex, idx) => (
                        <div
                          key={idx}
                          className={`grid grid-cols-4 gap-2 px-3 py-2.5 rounded-lg ${
                            idx % 2 === 0 ? "bg-white" : "bg-gray-50/60"
                          }`}
                        >
                          <span className="text-sm font-medium text-gray-800 col-span-2">
                            {ex.name}
                          </span>
                          <span className="text-sm text-gray-600 text-center">
                            {ex.sets} × {ex.reps}
                          </span>
                          <span className="text-sm text-gray-500 text-center">
                            {ex.rest}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Notes */}
                    {day.notes && (
                      <div className="mt-3 p-3 bg-blue-50 border border-blue-100 rounded-lg">
                        <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide mb-1">
                          Coach Notes
                        </p>
                        <p className="text-sm text-blue-800">{day.notes}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
