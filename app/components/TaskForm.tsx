"use client";

import { FormEvent, useState } from "react";

type TaskFormProps = {
  onAddTask?: (title: string, dueDate?: string | null) => void;
};

export function TaskForm({ onAddTask }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    if (onAddTask) {
      onAddTask(trimmedTitle, dueDate || null);
    }

    setTitle("");
    setDueDate("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 shadow-sm md:flex-row md:items-center"
    >
      <div className="flex-1">
        <label htmlFor="new-task" className="sr-only">
          Add a new task
        </label>
        <input
          id="new-task"
          type="text"
          value={title}
          onChange={event => setTitle(event.target.value)}
          placeholder="Add a new task"
          aria-label="Add a new task"
          className="w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 outline-none ring-0 placeholder:text-gray-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/30"
        />
      </div>
      <div className="flex items-center gap-3">
        <div>
          <label htmlFor="task-due-date" className="sr-only">
            Due date (optional)
          </label>
          <input
            id="task-due-date"
            type="date"
            value={dueDate}
            onChange={event => setDueDate(event.target.value)}
            aria-label="Due date (optional)"
            className="rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-900 outline-none ring-0 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/30"
          />
        </div>
        <button
          type="submit"
          className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          disabled={!title.trim()}
        >
          Add Task
        </button>
      </div>
    </form>
  );
}

