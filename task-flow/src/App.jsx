import React, { useState, useEffect, useCallback } from "react";
import TaskFormModal from "./components/TaskFormModal.jsx";
import TaskItem from "./components/TaskItem.jsx";
import FilterSortControls from "./components/FilterSortControls.jsx";
import { PlusIcon, EmptyIcon } from "./components/Icons.jsx";

// --- Helper Functions & Constants ---
const TASK_STORAGE_KEY = "taskflow_tasks";

const api = {
  getTasks: async () => {
    //TODO:
    try {
      //Get all tasks from backend
      const res = await fetch("http://localhost:5000/api/tasks");
      const data = await res.json();
      return data;

      const tasks = localStorage.getItem(TASK_STORAGE_KEY);
      return tasks ? JSON.parse(tasks) : [];
    } catch (error) {
      console.error("Failed to fetch tasks:", error);
      return [];
    }
  },
  saveTasks: async (tasks) => {
    try {
      localStorage.setItem(TASK_STORAGE_KEY, JSON.stringify(tasks));
      return true;
    } catch (error) {
      console.error("Failed to save tasks:", error);
      return false;
    }
  },
};

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortPriority, setSortPriority] = useState("default");

  useEffect(() => {
    const loadTasks = async () => {
      setIsLoading(true);
      const fetchedTasks = await api.getTasks();
      setTasks(fetchedTasks);
      setIsLoading(false);
    };
    loadTasks();
  }, []);

  const handleSaveTask = useCallback(
    async (taskData) => {
      console.log(taskData);
      if (!editingTask) {
        try {
          const res = await fetch("http://localhost:5000/api/tasks", {
            method: "POST",
            headers: {
              "Content-Type": "application/json", // ...but you need to TELL the server it's JSON.
            },
            body: JSON.stringify(taskData),
          });
        } catch (error) {
          console.log(error);
        }
      } else {
        try {
          const res = await fetch(
            `http://localhost:5000/api/tasks/${taskData._id}`,
            {
              method: "PATCH",
              headers: {
                "Content-Type": "application/json", // ...but you need to TELL the server it's JSON.
              },
              body: JSON.stringify(taskData),
            }
          );
        } catch (error) {
          console.log(error);
        }
      }

      const updatedTasks = editingTask
        ? tasks.map((t) => (t._id === taskData._id ? taskData : t))
        : [...tasks, taskData];
      setTasks(updatedTasks);
      await api.saveTasks(updatedTasks);
      setEditingTask(null);
      setIsModalOpen(false);
    },
    [tasks, editingTask]
  );

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };
  const handleDelete = useCallback(
    async (taskId) => {
      if (window.confirm("Are you sure you want to delete this task?")) {
        try {
          const res = await fetch(`http://localhost:5000/api/tasks/${taskId}`, {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json", // ...but you need to TELL the server it's JSON.
            },
          });
        } catch (error) {
          console.log(error);
        }

        const updatedTasks = tasks.filter((t) => t._id !== taskId);
        setTasks(updatedTasks);
        await api.saveTasks(updatedTasks);
      }
    },
    [tasks]
  );

  const handleCreateNew = () => {
    setEditingTask(null);
    setIsModalOpen(true);
  };

  const filteredTasks = tasks.filter(
    (task) => filterStatus === "All" || task.status === filterStatus
  );

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortPriority === "default") return 0;
    const priorityOrder = { High: 3, Medium: 2, Low: 1 };
    return sortPriority === "high-to-low"
      ? priorityOrder[b.priority] - priorityOrder[a.priority]
      : priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  return (
    <div className="bg-slate-900 min-h-screen font-sans text-slate-300">
      <div className="relative bg-gradient-to-b from-slate-900 to-slate-800 border-b border-slate-700">
        <header className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-extrabold text-slate-100">TaskFlow</h1>
          <p className="text-slate-200 mt-2 text-lg">
            Manage today. Achieve tomorrow
          </p>
        </header>
      </div>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-300">Your Tasks</h2>
            <button
              onClick={handleCreateNew}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transform"
            >
              <PlusIcon />
              New Task
            </button>
          </div>

          <FilterSortControls
            filter={filterStatus}
            setFilter={setFilterStatus}
            sort={sortPriority}
            setSort={setSortPriority}
          />

          {isLoading ? (
            <p className="text-center text-slate-400 py-10">Loading tasks...</p>
          ) : sortedTasks.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {sortedTasks.map((task) => (
                <TaskItem
                  key={task._id}
                  task={task}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          ) : (
            <div className="text-center bg-slate-800/80 backdrop-blur-sm p-12 rounded-xl shadow-md mt-8 border border-slate-700">
              <EmptyIcon />
              <h3 className="text-xl font-semibold text-slate-200 mt-4">
                No tasks found.
              </h3>
              <p className="text-slate-400 mt-2">
                Click "New Task" to get started and organize your day!
              </p>
            </div>
          )}
        </div>
      </main>
      {isModalOpen && (
        <TaskFormModal
          task={editingTask}
          onSave={handleSaveTask}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
}
