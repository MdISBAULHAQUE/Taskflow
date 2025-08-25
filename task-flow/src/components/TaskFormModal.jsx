import React, { useState, useEffect } from "react";

const TaskFormModal = ({ task, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: "",
    priority: "Medium",
    status: "Pending",
  });

  useEffect(() => {
    if (task) {
      setFormData({
        ...task,
        dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
      });
    } else {
      setFormData({
        title: "",
        description: "",
        dueDate: "",
        priority: "Medium",
        status: "Pending",
      });
    }
  }, [task]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert("Title is required.");
      return;
    }
    onSave({ ...formData, _id: task ? task._id : Date.now().toString() });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex justify-center items-center z-50 p-4 transition-opacity duration-300">
      <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-8 w-full max-w-lg transform transition-all duration-300 scale-100">
        <h2 className="text-3xl font-bold text-slate-100 mb-6">
          {task ? "Edit Task" : "Create New Task"}
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-semibold text-slate-400"
            >
              Title
            </label>
            <input
              type="text"
              name="title"
              id="title"
              value={formData.title}
              onChange={handleChange}
              className="mt-1 block w-full bg-slate-700 border border-slate-600 text-slate-200 rounded-lg shadow-sm py-2 px-4 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition"
              required
            />
          </div>
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-semibold text-slate-400"
            >
              Description
            </label>
            <textarea
              name="description"
              id="description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="mt-1 block w-full bg-slate-700 border border-slate-600 text-slate-200 rounded-lg shadow-sm py-2 px-4 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition"
            ></textarea>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="dueDate"
                className="block text-sm font-semibold text-slate-400"
              >
                Due Date
              </label>
              <input
                type="date"
                name="dueDate"
                id="dueDate"
                value={formData.dueDate}
                onChange={handleChange}
                className="mt-1 block w-full bg-slate-700 border border-slate-600 text-slate-200 rounded-lg shadow-sm py-2 px-4 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition"
              />
            </div>
            <div>
              <label
                htmlFor="priority"
                className="block text-sm font-semibold text-slate-400"
              >
                Priority
              </label>
              <select
                name="priority"
                id="priority"
                value={formData.priority}
                onChange={handleChange}
                className="mt-1 block w-full bg-slate-700 border border-slate-600 text-slate-200 rounded-lg shadow-sm py-2 px-4 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
          </div>
          <div>
            <label
              htmlFor="status"
              className="block text-sm font-semibold text-slate-400"
            >
              Status
            </label>
            <select
              name="status"
              id="status"
              value={formData.status}
              onChange={handleChange}
              className="mt-1 block w-full bg-slate-700 border border-slate-600 text-slate-200 rounded-lg shadow-sm py-2 px-4 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 transition"
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>
          </div>
          <div className="flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="bg-slate-700 text-slate-300 px-5 py-2 rounded-lg font-semibold hover:bg-slate-600 transition-colors duration-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white px-5 py-2 rounded-lg font-semibold hover:from-violet-700 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg"
            >
              Save Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskFormModal;
