import React from 'react';

const FilterSortControls = ({ filter, setFilter, sort, setSort }) => (
  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 p-4 bg-slate-800/60 backdrop-blur-sm rounded-xl shadow-md border border-slate-700">
    <div className="flex items-center gap-3">
      <label className="text-sm font-semibold text-slate-300">Filter:</label>
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="bg-slate-700 border border-slate-600 text-slate-200 rounded-lg shadow-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 transition"
      >
        <option value="All">All Statuses</option>
        <option value="Pending">Pending</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>
    </div>
    <div className="flex items-center gap-3">
      <label className="text-sm font-semibold text-slate-300">Sort by:</label>
      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="bg-slate-700 border border-slate-600 text-slate-200 rounded-lg shadow-sm py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 transition"
      >
        <option value="default">Default</option>
        <option value="high-to-low">Priority: High to Low</option>
        <option value="low-to-high">Priority: Low to High</option>
      </select>
    </div>
  </div>
);

export default FilterSortControls;
