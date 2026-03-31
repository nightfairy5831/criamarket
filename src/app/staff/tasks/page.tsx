"use client";

import { tasks, Task } from "@/data/mockData";
import { PlusIcon, ClockIcon } from "@/components/icons/Icons";

type KanbanColumn = {
  id: Task["status"];
  label: string;
  headerClass: string;
  dotClass: string;
};

const columns: KanbanColumn[] = [
  { id: "todo", label: "To Do", headerClass: "bg-gray-100 text-gray-700", dotClass: "bg-gray-400" },
  { id: "in_progress", label: "In Progress", headerClass: "bg-blue-50 text-blue-700", dotClass: "bg-blue-500" },
  { id: "done", label: "Done", headerClass: "bg-green-50 text-green-700", dotClass: "bg-green-500" },
];

function PriorityBadge({ priority }: { priority: Task["priority"] }) {
  const map: Record<Task["priority"], string> = {
    high: "badge-danger",
    medium: "badge-warning",
    low: "badge-success",
  };
  return (
    <span className={`badge ${map[priority]}`}>
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </span>
  );
}

function TaskCard({ task }: { task: Task }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 space-y-3 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-semibold text-primary-900 leading-snug">{task.title}</h3>
        <PriorityBadge priority={task.priority} />
      </div>
      <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">{task.description}</p>
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-primary-50 text-primary-700 text-xs font-medium">
          {task.category}
        </span>
        <span className="flex items-center gap-1 text-xs text-gray-400">
          <ClockIcon className="w-3.5 h-3.5" />
          {task.dueDate}
        </span>
      </div>
      <div className="pt-2 border-t border-gray-50">
        <p className="text-xs text-gray-500">
          <span className="font-medium text-gray-600">Assignee:</span> {task.assignee}
        </p>
      </div>
    </div>
  );
}

export default function TasksPage() {
  return (
    <div className="font-poppins space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="section-title">
            <span className="gradient-text">Task Management</span>
          </h1>
          <p className="text-gray-500 mt-1 text-sm">Track and manage internal team tasks.</p>
        </div>
        <button className="btn-primary text-sm px-4 py-2.5 flex items-center gap-2 self-start sm:self-auto">
          <PlusIcon className="w-4 h-4" />
          Add Task
        </button>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {columns.map((col) => {
          const colTasks = tasks.filter((t) => t.status === col.id);
          return (
            <div key={col.id} className="flex flex-col gap-3">
              {/* Column header */}
              <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl ${col.headerClass}`}>
                <span className={`w-2.5 h-2.5 rounded-full ${col.dotClass}`} />
                <span className="text-sm font-bold">{col.label}</span>
                <span className="ml-auto text-xs font-semibold opacity-70 bg-white/60 px-2 py-0.5 rounded-full">
                  {colTasks.length}
                </span>
              </div>

              {/* Task cards */}
              <div className="flex flex-col gap-3">
                {colTasks.length === 0 ? (
                  <div className="text-center py-8 text-xs text-gray-400 border-2 border-dashed border-gray-200 rounded-xl">
                    No tasks here
                  </div>
                ) : (
                  colTasks.map((task) => <TaskCard key={task.id} task={task} />)
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
