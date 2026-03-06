"use client";

import { useState } from "react";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string | null;
};

type TaskFilter = "all" | "active" | "completed";

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeFilter, setActiveFilter] = useState<TaskFilter>("all");

  const handleAddTask = (title: string, dueDate?: string | null) => {
    const newTask: Task = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title,
      completed: false,
      dueDate: dueDate || null,
    };

    setTasks(prev => [...prev, newTask]);
  };

  const handleUpdateTask = (id: string, updatedTitle: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? {
              ...task,
              title: updatedTitle,
              // Clear completion state whenever a task is edited
              completed: false,
            }
          : task,
      ),
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const handleToggleTaskCompleted = (id: string) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const filteredTasks = tasks.filter(task => {
    if (activeFilter === "active") return !task.completed;
    if (activeFilter === "completed") return task.completed;
    return true;
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;

  const getFilterButtonClasses = (filter: TaskFilter) => {
    const isActive = activeFilter === filter;

    const baseClasses =
      "flex-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60";

    const activeClasses =
      "border-blue-600 bg-blue-600 text-white hover:bg-blue-700";

    const inactiveClasses =
      "border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800";

    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  return (
    <main className="min-h-screen bg-zinc-100 px-4 py-10 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
        <header className="flex flex-col gap-1 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Task Manager
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Add tasks, set due dates, and stay organized.
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-500">
            Total:{" "}
            <span className="font-medium text-zinc-800 dark:text-zinc-100">
              {totalTasks}
            </span>{" "}
            · Completed:{" "}
            <span className="font-medium text-emerald-600 dark:text-emerald-400">
              {completedTasks}
            </span>
          </p>
        </header>

        <TaskForm onAddTask={handleAddTask} />

        {tasks.length > 0 && (
          <section className="mt-2 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 rounded-full bg-zinc-100 p-1 text-xs dark:bg-zinc-900/60">
              <button
                type="button"
                className={getFilterButtonClasses("all")}
                onClick={() => setActiveFilter("all")}
              >
                All
              </button>
              <button
                type="button"
                className={getFilterButtonClasses("active")}
                onClick={() => setActiveFilter("active")}
              >
                Active
              </button>
              <button
                type="button"
                className={getFilterButtonClasses("completed")}
                onClick={() => setActiveFilter("completed")}
              >
                Completed
              </button>
            </div>

            <TaskList
              tasks={filteredTasks}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
              onToggleTaskCompleted={handleToggleTaskCompleted}
            />
          </section>
        )}

        {tasks.length === 0 && (
          <p className="text-sm text-center text-zinc-400">
            No tasks yet. Add your first one above.
          </p>
        )}
      </div>
    </main>
  );
}

/*
"use client";

import { useState } from "react";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string | null;
};

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;

  const addTask = (title: string, dueDate?: string | null) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      dueDate: dueDate || null,
    };

    setTasks(previous => [...previous, newTask]);
  };

  const updateTask = (id: string, title: string) => {
    setTasks(previous =>
      previous.map(task =>
        task.id === id
          ? {
              ...task,
              title,
              // Clear completion state whenever a task is edited
              completed: false,
            }
          : task,
      ),
    );
  };

  const toggleTaskCompleted = (id: string) => {
    setTasks(previous =>
      previous.map(task =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task,
      ),
    );
  };

  const deleteTask = (id: string) => {
    setTasks(previous => previous.filter(task => task.id !== id));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-10 font-sans dark:bg-black">
      <main className="w-full max-w-2xl space-y-6 rounded-2xl bg-white p-8 shadow-lg ring-1 ring-black/5 dark:bg-zinc-900 dark:ring-white/10">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Task Manager
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Add, update, and track due dates for your tasks.
          </p>
        </header>

        <TaskForm onAddTask={addTask} />

        <section className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Tasks
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Total:{" "}
              <span className="font-medium text-zinc-700 dark:text-zinc-100">
                {totalTasks}
              </span>{" "}
              · Completed:{" "}
              <span className="font-medium text-emerald-600 dark:text-emerald-400">
                {completedTasks}
              </span>
            </p>
          </div>
          {tasks.length === 0 ? (
            <p className="text-sm text-zinc-400">
              No tasks yet. Add your first one above.
            </p>
          ) : (
            <TaskList
              tasks={tasks}
              onUpdateTask={updateTask}
              onDeleteTask={deleteTask}
              onToggleTaskCompleted={toggleTaskCompleted}
            />
          )}
        </section>
      </main>
    </div>
  );
}

\"use client\";

import { useState } from "react";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

type TaskFilter = "all" | "active" | "completed";

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [activeFilter, setActiveFilter] = useState<TaskFilter>("all");

  const handleAddTask = (title: string) => {
    const newTask: Task = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
  };

  const handleUpdateTask = (id: string, updatedTitle: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, title: updatedTitle } : task,
      ),
    );
  };

  const handleDeleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleToggleTaskCompleted = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === "active") return !task.completed;
    if (activeFilter === "completed") return task.completed;
    return true;
  });

  const getFilterButtonClasses = (filter: TaskFilter) => {
    const isActive = activeFilter === filter;

    const baseClasses =
      "flex-1 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60";

    const activeClasses =
      "border-blue-600 bg-blue-600 text-white hover:bg-blue-700";

    const inactiveClasses =
      "border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800";

    return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
  };

  return (
    <main className="min-h-screen bg-zinc-100 px-4 py-10 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-5">
        <header className="flex flex-col gap-1 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Task Manager
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Add tasks, mark them complete, and stay organized.
          </p>
        </header>

        <TaskForm onAddTask={handleAddTask} />

        {tasks.length > 0 && (
          <section className="mt-2 flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2 rounded-full bg-zinc-100 p-1 text-xs dark:bg-zinc-900/60">
              <button
                type="button"
                className={getFilterButtonClasses("all")}
                onClick={() => setActiveFilter("all")}
              >
                All
              </button>
              <button
                type="button"
                className={getFilterButtonClasses("active")}
                onClick={() => setActiveFilter("active")}
              >
                Active
              </button>
              <button
                type="button"
                className={getFilterButtonClasses("completed")}
                onClick={() => setActiveFilter("completed")}
              >
                Completed
              </button>
            </div>

            <TaskList
              tasks={filteredTasks}
              onUpdateTask={handleUpdateTask}
              onDeleteTask={handleDeleteTask}
              onToggleTaskCompleted={handleToggleTaskCompleted}
            />
          </section>
        )}
      </div>
    </main>
  );
}

*/
