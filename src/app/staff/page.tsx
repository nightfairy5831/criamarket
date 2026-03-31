"use client";

import {
  UsersIcon,
  CheckIcon,
  CreditCardIcon,
  CalendarIcon,
  PlusIcon,
  ClockIcon,
} from "@/components/icons/Icons";
import { sessions, dashboardStats } from "@/data/mockData";

const todaySessions = sessions.filter((s) => s.date === "2026-03-31");

const recentActivity = [
  { id: 1, text: "João Silva confirmed session for April 1st", time: "08:30", type: "session" },
  { id: 2, text: "New client Beatriz Almeida registered", time: "07:45", type: "client" },
  { id: 3, text: "Payment received from Miguel Rodrigues — €59.99", time: "Yesterday", type: "payment" },
  { id: 4, text: "Task 'Class schedule update' marked as done", time: "Yesterday", type: "task" },
  { id: 5, text: "Campaign 'Easter Holiday Hours' sent to 200 members", time: "Mar 25", type: "campaign" },
];

function statusBadge(status: string) {
  if (status === "confirmed") return "badge-success";
  if (status === "pending") return "badge-warning";
  return "badge-danger";
}

export default function StaffDashboard() {
  return (
    <div className="font-poppins space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-primary-900">
          Good morning, <span className="gradient-text">Carlos</span>
        </h1>
        <p className="text-gray-500 mt-1 text-sm">Tuesday, March 31, 2026</p>
      </div>

      {/* Primary stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="stat-card border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Clients</p>
              <p className="text-3xl font-bold text-primary-900 mt-1">{dashboardStats.totalClients}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center">
              <UsersIcon className="w-6 h-6 text-blue-500" />
            </div>
          </div>
        </div>

        <div className="stat-card border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Active Members</p>
              <p className="text-3xl font-bold text-primary-900 mt-1">{dashboardStats.activeClients}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center">
              <CheckIcon className="w-6 h-6 text-green-500" />
            </div>
          </div>
        </div>

        <div className="stat-card border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Monthly Revenue</p>
              <p className="text-3xl font-bold text-primary-900 mt-1">
                €{dashboardStats.monthlyRevenue.toLocaleString("pt-PT", { minimumFractionDigits: 2 })}
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center">
              <CreditCardIcon className="w-6 h-6 text-purple-500" />
            </div>
          </div>
        </div>

        <div className="stat-card border-orange-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Today's Sessions</p>
              <p className="text-3xl font-bold text-primary-900 mt-1">{dashboardStats.sessionsToday}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center">
              <CalendarIcon className="w-6 h-6 text-orange-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Secondary stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white rounded-xl shadow-md p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
            <UsersIcon className="w-5 h-5 text-blue-500" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">New Clients This Month</p>
            <p className="text-2xl font-bold text-primary-900">{dashboardStats.newClientsThisMonth}</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
            <CheckIcon className="w-5 h-5 text-green-500" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Attendance Rate</p>
            <p className="text-2xl font-bold text-primary-900">{dashboardStats.attendanceRate}%</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-yellow-50 flex items-center justify-center flex-shrink-0">
            <CreditCardIcon className="w-5 h-5 text-yellow-500" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Pending Payments</p>
            <p className="text-2xl font-bold text-primary-900">{dashboardStats.pendingPayments}</p>
          </div>
        </div>
      </div>

      {/* Bottom grid: Schedule + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-primary-900">Today's Schedule</h2>
            <span className="text-xs text-gray-400 font-medium">March 31, 2026</span>
          </div>
          <div className="space-y-3">
            {todaySessions.length === 0 ? (
              <p className="text-sm text-gray-400">No sessions scheduled for today.</p>
            ) : (
              todaySessions.map((s) => (
                <div
                  key={s.id}
                  className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                >
                  <div className="flex-shrink-0 w-14 text-center">
                    <span className="text-xs font-bold text-primary-700 bg-primary-50 px-2 py-1 rounded-md">
                      {s.time}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-primary-900 truncate">{s.client}</p>
                    <p className="text-xs text-gray-500 truncate">{s.type} · {s.duration}</p>
                  </div>
                  <span className={`badge ${statusBadge(s.status)}`}>
                    {s.status.charAt(0).toUpperCase() + s.status.slice(1)}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h2 className="text-lg font-bold text-primary-900 mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {recentActivity.map((item) => (
              <div key={item.id} className="flex items-start gap-3">
                <div className="w-2 h-2 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 leading-snug">{item.text}</p>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0 flex items-center gap-1">
                  <ClockIcon className="w-3 h-3" />
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-lg font-bold text-primary-900 mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <button className="btn-primary text-sm px-4 py-2 flex items-center gap-2">
            <PlusIcon className="w-4 h-4" />
            Add Client
          </button>
          <button className="btn-primary text-sm px-4 py-2 flex items-center gap-2">
            <PlusIcon className="w-4 h-4" />
            Create Plan
          </button>
          <button className="btn-primary text-sm px-4 py-2 flex items-center gap-2">
            <PlusIcon className="w-4 h-4" />
            Send Campaign
          </button>
          <button className="btn-primary text-sm px-4 py-2 flex items-center gap-2">
            <CreditCardIcon className="w-4 h-4" />
            View Payments
          </button>
        </div>
      </div>
    </div>
  );
}
