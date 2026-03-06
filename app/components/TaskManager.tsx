"use client";

import { useState } from "react";
import { TaskForm } from "./TaskForm";
import { TaskList } from "./TaskList";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

export function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;

  const addTask = (title: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
    };

    setTasks((previous) => [...previous, newTask]);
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
    setTasks((previous) =>
      previous.map((task) =>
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
    setTasks((previous) => previous.filter((task) => task.id !== id));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4 py-10 font-sans dark:bg-black">
      <main className="w-full max-w-2xl space-y-6 rounded-2xl bg-white p-8 shadow-lg ring-1 ring-black/5 dark:bg-zinc-900 dark:ring-white/10">
        <header className="space-y-1">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
            Task Manager
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Add, update, and delete your tasks.
          </p>
        </header>

        <TaskForm onAddTask={addTask} />

        <section className="space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Tasks
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Total: <span className="font-medium text-zinc-700 dark:text-zinc-100">{totalTasks}</span>{" "}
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

