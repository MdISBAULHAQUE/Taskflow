import React from "react";
import { EditIcon, DeleteIcon } from "./Icons.jsx";

// We need to pass these style objects as props or define them here
// For simplicity, we'll define them here, but for larger apps, a shared style file is better.
const PRIORITY_STYLES = {
  Low: "bg-sky-100 text-sky-800 border-sky-200",
  Medium: "bg-yellow-100 text-yellow-800 border-yellow-200",
  High: "bg-red-100 text-red-800 border-red-200",
};

const STATUS_STYLES = {
  Pending: "bg-slate-200 text-slate-800 border-slate-300",
  "In Progress": "bg-violet-200 text-violet-800 border-violet-300",
  Done: "bg-emerald-200 text-emerald-800 border-emerald-300",
};

const formatDate = (dateString) => {
  if (!dateString) return "No due date";
  const options = { year: "numeric", month: "short", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
};

const TaskItem = ({ task, onEdit, onDelete }) => (
  <div className="bg-slate-800 rounded-xl shadow-lg p-5 flex flex-col justify-between hover:shadow-violet-500/20 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group border border-slate-700">
    <div>
      <h3 className="text-xl font-bold text-slate-100 break-words">
        {task.title}
      </h3>
      <p className="text-slate-400 mt-2 text-sm break-words min-h-[40px]">
        {task.description || "No description provided."}
      </p>
      <div className="text-sm text-slate-500 mt-4 font-medium">
        {formatDate(task.dueDate)}
      </div>
      <div className="flex items-center space-x-2 mt-4 text-xs font-bold">
        <span
          className={`px-3 py-1 rounded-full border ${
            PRIORITY_STYLES[task.priority]
          }`}
        >
          {task.priority} Priority
        </span>
        <span
          className={`px-3 py-1 rounded-full border ${
            STATUS_STYLES[task.status]
          }`}
        >
          {task.status}
        </span>
      </div>
    </div>
    <div className="flex justify-end space-x-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <button
        onClick={() => onEdit(task)}
        className="text-slate-400 hover:text-violet-400 transition p-2 rounded-full hover:bg-slate-700"
      >
        <EditIcon />
      </button>
      <button
        onClick={() => onDelete(task._id)}
        className="text-slate-400 hover:text-red-400 transition p-2 rounded-full hover:bg-slate-700"
      >
        <DeleteIcon />
      </button>
    </div>
  </div>
);

export default TaskItem;
