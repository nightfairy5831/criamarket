"use client";

import { useState } from "react";
import { sessions } from "@/data/mockData";
import {
  CalendarIcon,
  ClockIcon,
  CheckIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
} from "@/components/icons/Icons";

const TODAY = "2026-03-31";

function toDateStr(d: Date) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function addDays(d: Date, n: number) {
  const result = new Date(d);
  result.setDate(result.getDate() + n);
  return result;
}

function getWeekStart(d: Date) {
  const dayOfWeek = d.getDay(); // 0=Sun
  const monday = new Date(d);
  monday.setDate(d.getDate() - ((dayOfWeek + 6) % 7));
  monday.setHours(0, 0, 0, 0);
  return monday;
}

function formatDayHeader(d: Date) {
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric" });
}

function formatMonthYear(d: Date) {
  return d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
}

function formatFullDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getStatusClass(status: "confirmed" | "pending" | "cancelled") {
  switch (status) {
    case "confirmed":
      return "badge-success";
    case "pending":
      return "badge-warning";
    case "cancelled":
      return "badge-danger";
  }
}

function getStatusDot(status: "confirmed" | "pending" | "cancelled") {
  switch (status) {
    case "confirmed":
      return "bg-green-500";
    case "pending":
      return "bg-yellow-400";
    case "cancelled":
      return "bg-red-500";
  }
}

function getSessionTypeColor(type: string) {
  if (type.toLowerCase().includes("personal"))
    return "bg-blue-50 border-blue-200 text-blue-800";
  if (type.toLowerCase().includes("group"))
    return "bg-purple-50 border-purple-200 text-purple-800";
  if (type.toLowerCase().includes("assessment"))
    return "bg-orange-50 border-orange-200 text-orange-800";
  return "bg-gray-50 border-gray-200 text-gray-700";
}

export default function CalendarPage() {
  const todayDate = new Date(TODAY + "T00:00:00");
  const [weekStart, setWeekStart] = useState(getWeekStart(todayDate));

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  function prevWeek() {
    setWeekStart((w) => addDays(w, -7));
  }
  function nextWeek() {
    setWeekStart((w) => addDays(w, 7));
  }

  const allSessions = sessions; // show all sessions in calendar view

  const upcomingSessions = sessions
    .filter((s) => s.date >= TODAY)
    .sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return a.time.localeCompare(b.time);
    });

  return (
    <div className="font-poppins space-y-8">
      {/* Page title */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-primary-900">
          My <span className="gradient-text">Calendar</span>
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Manage and track all your scheduled sessions.
        </p>
      </div>

      {/* Calendar Card */}
      <div className="card overflow-hidden p-0">
        {/* Week Navigation Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
          <button
            type="button"
            onClick={prevWeek}
            className="p-2 rounded-lg hover:bg-gray-200 transition-colors text-gray-600"
            aria-label="Previous week"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-4 h-4 text-primary-600" />
            <span className="text-sm font-semibold text-primary-900">
              {formatMonthYear(weekStart)}
            </span>
            <span className="text-gray-400 text-sm hidden sm:inline">
              ·{" "}
              {weekStart.toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
              })}{" "}
              –{" "}
              {addDays(weekStart, 6).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "short",
              })}
            </span>
          </div>
          <button
            type="button"
            onClick={nextWeek}
            className="p-2 rounded-lg hover:bg-gray-200 transition-colors text-gray-600"
            aria-label="Next week"
          >
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Day columns — scrollable on mobile */}
        <div className="overflow-x-auto">
          <div className="grid grid-cols-7 min-w-[700px]">
            {weekDays.map((day) => {
              const dateStr = toDateStr(day);
              const isToday = dateStr === TODAY;
              const daySessions = allSessions.filter(
                (s) => s.date === dateStr
              );

              return (
                <div
                  key={dateStr}
                  className={`border-r border-gray-100 last:border-r-0 min-h-[160px] ${
                    isToday ? "bg-blue-50/40" : ""
                  }`}
                >
                  {/* Day header */}
                  <div
                    className={`px-2 py-2.5 text-center border-b ${
                      isToday
                        ? "border-blue-200 bg-blue-50"
                        : "border-gray-100"
                    }`}
                  >
                    <p
                      className={`text-xs font-semibold uppercase tracking-wide ${
                        isToday ? "text-blue-600" : "text-gray-500"
                      }`}
                    >
                      {day.toLocaleDateString("en-GB", { weekday: "short" })}
                    </p>
                    <p
                      className={`text-lg font-bold mt-0.5 ${
                        isToday ? "text-blue-600" : "text-gray-700"
                      }`}
                    >
                      {day.getDate()}
                    </p>
                    {isToday && (
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-500 mt-0.5" />
                    )}
                  </div>

                  {/* Sessions in this day */}
                  <div className="p-1.5 space-y-1.5">
                    {daySessions.length === 0 ? (
                      <p className="text-xs text-gray-300 text-center py-3 italic">
                        Free
                      </p>
                    ) : (
                      daySessions.map((s) => (
                        <div
                          key={s.id}
                          className={`border rounded-lg p-1.5 ${getSessionTypeColor(
                            s.type
                          )}`}
                        >
                          <div className="flex items-center gap-1 mb-0.5">
                            <div
                              className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${getStatusDot(
                                s.status
                              )}`}
                            />
                            <span className="text-xs font-bold truncate">
                              {s.time}
                            </span>
                          </div>
                          <p className="text-xs font-semibold truncate leading-tight">
                            {s.type.replace("Group Class - ", "")}
                          </p>
                          <p className="text-xs opacity-70 truncate">
                            {s.trainer.split(" ")[0]}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-4 px-6 py-3 border-t border-gray-100 bg-gray-50/50">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Status:
          </span>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
            <span className="text-xs text-gray-600">Confirmed</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-yellow-400 inline-block" />
            <span className="text-xs text-gray-600">Pending</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
            <span className="text-xs text-gray-600">Cancelled</span>
          </div>
        </div>
      </div>

      {/* Upcoming Sessions List */}
      <div className="card">
        <div className="flex items-center gap-2 mb-5">
          <ClockIcon className="w-5 h-5 text-primary-600" />
          <h2 className="text-lg font-bold text-primary-900">
            Upcoming Sessions
          </h2>
        </div>

        {upcomingSessions.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-8">
            No upcoming sessions scheduled.
          </p>
        ) : (
          <div className="space-y-3">
            {upcomingSessions.map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                {/* Left: icon + info */}
                <div className="flex items-center gap-4 min-w-0">
                  {/* Date box */}
                  <div className="flex-shrink-0 text-center w-12 h-12 rounded-xl bg-white shadow-sm border border-gray-100 flex flex-col items-center justify-center">
                    <p className="text-xs font-semibold text-gray-500 uppercase leading-none">
                      {new Date(
                        session.date + "T00:00:00"
                      ).toLocaleDateString("en-GB", { month: "short" })}
                    </p>
                    <p className="text-lg font-bold text-primary-800 leading-tight">
                      {new Date(session.date + "T00:00:00").getDate()}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-sm font-bold text-gray-800 truncate">
                      {session.type}
                    </p>
                    <div className="flex items-center gap-3 mt-0.5 flex-wrap">
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <ClockIcon className="w-3 h-3" />
                        {session.time} · {session.duration}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <CheckIcon className="w-3 h-3" />
                        {session.trainer}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {session.date === TODAY
                        ? "Today"
                        : formatFullDate(session.date)}
                    </p>
                  </div>
                </div>

                {/* Right: status badge */}
                <div className="flex-shrink-0">
                  <span className={getStatusClass(session.status)}>
                    {session.status.charAt(0).toUpperCase() +
                      session.status.slice(1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
