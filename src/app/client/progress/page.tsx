"use client";

import { measurements } from "@/data/mockData";
import { TrendDownIcon, TrendUpIcon } from "@/components/icons/Icons";

function formatMonthLabel(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", { month: "short", year: "2-digit" });
}

function formatFullDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function diffLabel(val: number, unit = "") {
  const sign = val > 0 ? "+" : "";
  return `${sign}${val.toFixed(1)}${unit}`;
}

export default function ProgressPage() {
  const latest = measurements[measurements.length - 1];
  const first = measurements[0];

  // Weight bar chart: scale relative to max weight
  const maxWeight = Math.max(...measurements.map((m) => m.weight));
  const minWeight = Math.min(...measurements.map((m) => m.weight));
  const weightRange = maxWeight - minWeight + 2;

  const maxFat = Math.max(...measurements.map((m) => m.bodyFat));
  const minFat = Math.min(...measurements.map((m) => m.bodyFat));
  const fatRange = maxFat - minFat + 2;

  return (
    <div className="font-poppins space-y-8">
      {/* Page title */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-primary-900">
          My <span className="gradient-text">Progress</span>
        </h1>
        <p className="text-gray-500 mt-1 text-sm">
          Track your body composition changes over time.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Current Weight */}
        <div className="stat-card border-blue-500">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Current Weight
              </p>
              <p className="text-3xl font-bold text-gray-800">
                {latest.weight}
                <span className="text-base font-medium text-gray-500 ml-1">
                  kg
                </span>
              </p>
              <p className="text-xs text-green-600 font-semibold mt-1 flex items-center gap-1">
                <TrendDownIcon className="w-3 h-3" />
                {diffLabel(latest.weight - first.weight, " kg")} since start
              </p>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg">
              <TrendDownIcon className="w-6 h-6 text-blue-500" />
            </div>
          </div>
        </div>

        {/* Body Fat */}
        <div className="stat-card border-orange-500">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Body Fat
              </p>
              <p className="text-3xl font-bold text-gray-800">
                {latest.bodyFat}
                <span className="text-base font-medium text-gray-500 ml-1">
                  %
                </span>
              </p>
              <p className="text-xs text-green-600 font-semibold mt-1 flex items-center gap-1">
                <TrendDownIcon className="w-3 h-3" />
                {diffLabel(latest.bodyFat - first.bodyFat, "%")} since start
              </p>
            </div>
            <div className="p-2 bg-orange-50 rounded-lg">
              <TrendDownIcon className="w-6 h-6 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Muscle Mass */}
        <div className="stat-card border-green-500">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Muscle Mass
              </p>
              <p className="text-3xl font-bold text-gray-800">
                {latest.muscleMass}
                <span className="text-base font-medium text-gray-500 ml-1">
                  kg
                </span>
              </p>
              <p className="text-xs text-green-600 font-semibold mt-1 flex items-center gap-1">
                <TrendUpIcon className="w-3 h-3" />
                +{(latest.muscleMass - first.muscleMass).toFixed(1)} kg since
                start
              </p>
            </div>
            <div className="p-2 bg-green-50 rounded-lg">
              <TrendUpIcon className="w-6 h-6 text-green-500" />
            </div>
          </div>
        </div>
      </div>

      {/* Visual Bar Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weight Chart */}
        <div className="card">
          <h2 className="text-base font-bold text-primary-900 mb-5">
            Weight Over Time (kg)
          </h2>
          <div className="space-y-3">
            {measurements.map((m) => {
              const pct = ((m.weight - minWeight + 1) / weightRange) * 100;
              return (
                <div key={m.date} className="flex items-center gap-3">
                  <span className="text-xs font-medium text-gray-500 w-14 flex-shrink-0 text-right">
                    {formatMonthLabel(m.date)}
                  </span>
                  <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full flex items-center justify-end pr-2 transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-gray-700 w-12 flex-shrink-0">
                    {m.weight} kg
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Body Fat Chart */}
        <div className="card">
          <h2 className="text-base font-bold text-primary-900 mb-5">
            Body Fat Over Time (%)
          </h2>
          <div className="space-y-3">
            {measurements.map((m) => {
              const pct = ((m.bodyFat - minFat + 1) / fatRange) * 100;
              return (
                <div key={m.date} className="flex items-center gap-3">
                  <span className="text-xs font-medium text-gray-500 w-14 flex-shrink-0 text-right">
                    {formatMonthLabel(m.date)}
                  </span>
                  <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange-500 to-orange-400 rounded-full transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-gray-700 w-12 flex-shrink-0">
                    {m.bodyFat}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* First vs Latest Comparison */}
      <div className="card">
        <h2 className="text-base font-bold text-primary-900 mb-5">
          Progress Comparison
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {(
            [
              { label: "Weight", key: "weight", unit: "kg", lower: true },
              { label: "Body Fat", key: "bodyFat", unit: "%", lower: true },
              { label: "Muscle Mass", key: "muscleMass", unit: "kg", lower: false },
              { label: "Waist", key: "waist", unit: "cm", lower: true },
              { label: "Chest", key: "chest", unit: "cm", lower: false },
              { label: "Arms", key: "arms", unit: "cm", lower: false },
              { label: "Thighs", key: "thighs", unit: "cm", lower: false },
              { label: "Hips", key: "hips", unit: "cm", lower: true },
            ] as const
          ).map(({ label, key, unit, lower }) => {
            const diff = latest[key] - first[key];
            const improved = lower ? diff < 0 : diff > 0;
            const sign = diff > 0 ? "+" : "";
            return (
              <div
                key={key}
                className="bg-gray-50 rounded-xl p-4 text-center"
              >
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                  {label}
                </p>
                <p className="text-lg font-bold text-gray-800">
                  {latest[key]}
                  <span className="text-xs text-gray-500 ml-0.5">{unit}</span>
                </p>
                <p className="text-xs text-gray-400 mt-0.5">
                  from {first[key]}
                  {unit}
                </p>
                <span
                  className={`inline-block mt-1.5 text-xs font-bold ${
                    improved ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {sign}
                  {diff.toFixed(1)}
                  {unit}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Measurements Table */}
      <div className="card overflow-hidden p-0">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-primary-900">
            Detailed Measurements
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="table-header">Date</th>
                <th className="table-header">Weight</th>
                <th className="table-header">Body Fat%</th>
                <th className="table-header">Muscle Mass</th>
                <th className="table-header">Chest</th>
                <th className="table-header">Waist</th>
                <th className="table-header">Arms</th>
                <th className="table-header">Thighs</th>
              </tr>
            </thead>
            <tbody>
              {measurements.map((m, idx) => (
                <tr
                  key={m.date}
                  className={idx % 2 === 0 ? "bg-white" : "bg-gray-50/60"}
                >
                  <td className="table-cell font-medium text-gray-800">
                    {formatFullDate(m.date)}
                  </td>
                  <td className="table-cell">{m.weight} kg</td>
                  <td className="table-cell">{m.bodyFat}%</td>
                  <td className="table-cell">{m.muscleMass} kg</td>
                  <td className="table-cell">{m.chest} cm</td>
                  <td className="table-cell">{m.waist} cm</td>
                  <td className="table-cell">{m.arms} cm</td>
                  <td className="table-cell">{m.thighs} cm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
