"use client";

import Link from "next/link";
import {
  ClockIcon,
  DumbbellIcon,
  FireIcon,
  TrendDownIcon,
  CalendarIcon,
  VideoIcon,
  ChartIcon,
  CheckIcon,
} from "@/components/icons/Icons";
import {
  trainingPlans,
  sessions,
  clientDashboardStats,
} from "@/data/mockData";

const TODAY = "2026-03-31";

function formatDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatDisplayDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ClientDashboard() {
  const recentTraining = trainingPlans.slice(0, 3);
  const upcomingSessions = sessions
    .filter((s) => s.client === "João Silva" && s.date >= TODAY)
    .slice(0, 3);

  return (
    <div className="font-poppins space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-primary-900">
          Welcome back, <span className="gradient-text">João!</span>
        </h1>
        <p className="text-gray-500 mt-1">{formatDisplayDate(TODAY)}</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {/* Next Session */}
        <div className="stat-card border-blue-500">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Next Session
              </p>
              <p className="text-sm font-semibold text-gray-800 leading-tight">
                Today, 09:00
              </p>
              <p className="text-xs text-gray-500 mt-0.5">PT with Carlos</p>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg">
              <ClockIcon className="w-6 h-6 text-blue-500" />
            </div>
          </div>
        </div>

        {/* Completed Workouts */}
        <div className="stat-card border-green-500">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Completed Workouts
              </p>
              <p className="text-2xl font-bold text-gray-800">
                {clientDashboardStats.completedWorkouts}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">this month</p>
            </div>
            <div className="p-2 bg-green-50 rounded-lg">
              <DumbbellIcon className="w-6 h-6 text-green-500" />
            </div>
          </div>
        </div>

        {/* Current Streak */}
        <div className="stat-card border-orange-500">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Current Streak
              </p>
              <p className="text-2xl font-bold text-gray-800">
                {clientDashboardStats.currentStreak}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">days</p>
            </div>
            <div className="p-2 bg-orange-50 rounded-lg">
              <FireIcon className="w-6 h-6 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Weight Progress */}
        <div className="stat-card border-purple-500">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Weight Progress
              </p>
              <p className="text-2xl font-bold text-gray-800">
                {clientDashboardStats.weightChange} kg
              </p>
              <p className="text-xs text-green-600 font-medium mt-0.5">
                Great progress!
              </p>
            </div>
            <div className="p-2 bg-purple-50 rounded-lg">
              <TrendDownIcon className="w-6 h-6 text-purple-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-lg font-bold text-primary-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Link
            href="/client/training"
            className="flex flex-col items-center gap-2 p-4 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors text-center group"
          >
            <div className="p-2.5 bg-blue-500 rounded-xl group-hover:scale-110 transition-transform">
              <DumbbellIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-semibold text-blue-800">
              Training Plans
            </span>
          </Link>

          <Link
            href="/client/progress"
            className="flex flex-col items-center gap-2 p-4 rounded-xl bg-green-50 hover:bg-green-100 transition-colors text-center group"
          >
            <div className="p-2.5 bg-green-500 rounded-xl group-hover:scale-110 transition-transform">
              <ChartIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-semibold text-green-800">
              My Progress
            </span>
          </Link>

          <Link
            href="/client/content"
            className="flex flex-col items-center gap-2 p-4 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors text-center group"
          >
            <div className="p-2.5 bg-purple-500 rounded-xl group-hover:scale-110 transition-transform">
              <VideoIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-semibold text-purple-800">
              Videos
            </span>
          </Link>

          <Link
            href="/client/calendar"
            className="flex flex-col items-center gap-2 p-4 rounded-xl bg-orange-50 hover:bg-orange-100 transition-colors text-center group"
          >
            <div className="p-2.5 bg-orange-500 rounded-xl group-hover:scale-110 transition-transform">
              <CalendarIcon className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-semibold text-orange-800">
              Calendar
            </span>
          </Link>
        </div>
      </div>

      {/* Recent Training & Upcoming Sessions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Training */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-primary-900">
              Recent Training
            </h2>
            <Link
              href="/client/training"
              className="text-xs font-semibold text-primary-600 hover:text-primary-700"
            >
              View all →
            </Link>
          </div>
          <div className="space-y-3">
            {recentTraining.map((day) => (
              <div
                key={day.id}
                className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-2 h-2 rounded-full flex-shrink-0 ${
                      day.completed ? "bg-green-500" : "bg-gray-300"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">
                      {day.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatDate(day.date)} · {day.type}
                    </p>
                  </div>
                </div>
                <div className="flex-shrink-0 ml-2">
                  {day.completed ? (
                    <span className="badge-success flex items-center gap-1">
                      <CheckIcon className="w-3 h-3" />
                      Done
                    </span>
                  ) : (
                    <span className="badge-warning">Upcoming</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Sessions */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-primary-900">
              Upcoming Sessions
            </h2>
            <Link
              href="/client/calendar"
              className="text-xs font-semibold text-primary-600 hover:text-primary-700"
            >
              View all →
            </Link>
          </div>
          {upcomingSessions.length === 0 ? (
            <p className="text-sm text-gray-500 text-center py-6">
              No upcoming sessions scheduled.
            </p>
          ) : (
            <div className="space-y-3">
              {upcomingSessions.map((session) => (
                <div
                  key={session.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="p-1.5 bg-blue-100 rounded-lg flex-shrink-0">
                      <ClockIcon className="w-4 h-4 text-blue-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">
                        {session.type}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(session.date)} at {session.time} ·{" "}
                        {session.trainer}
                      </p>
                    </div>
                  </div>
                  <div className="flex-shrink-0 ml-2">
                    {session.status === "confirmed" ? (
                      <span className="badge-success">Confirmed</span>
                    ) : session.status === "pending" ? (
                      <span className="badge-warning">Pending</span>
                    ) : (
                      <span className="badge-danger">Cancelled</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
