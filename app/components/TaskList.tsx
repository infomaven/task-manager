"use client";

import { useState } from "react";
import { TaskItem } from "./TaskItem";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  // dueDate is always present, defaults to today if not provided
  dueDate: string;
};


type TaskListProps = {
  tasks: Task[];
  onUpdateTask: (id: string, title: string) => void;
  onDeleteTask: (id: string) => void;
  onToggleTaskCompleted: (id: string) => void;
};

export function TaskList({
  tasks,
  onUpdateTask,
  onDeleteTask,
  onToggleTaskCompleted,
}: TaskListProps) {
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editingValue, setEditingValue] = useState("");

  const handleEditStart = (id: string, initialValue: string) => {
    setEditingTaskId(id);
    setEditingValue(initialValue);
  };

  const handleEditCancel = () => {
    setEditingTaskId(null);
    setEditingValue("");
  };

  const handleEditChange = (value: string) => {
    setEditingValue(value);
  };

  const handleEditSave = (id: string, newValue: string) => {
    onUpdateTask(id, newValue);
    setEditingTaskId(null);
    setEditingValue("");
  };

  if (tasks.length === 0) {
    return null;
  }

  return (
    <ul className="divide-y divide-zinc-100 overflow-hidden rounded-lg border border-zinc-100 bg-white text-sm shadow-sm dark:divide-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/60">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          isEditing={editingTaskId === task.id}
          editingValue={editingTaskId === task.id ? editingValue : task.title}
          onEditStart={handleEditStart}
          onEditCancel={handleEditCancel}
          onEditChange={handleEditChange}
          onEditSave={handleEditSave}
          onUpdate={onUpdateTask}
          onDelete={onDeleteTask}
          onToggleComplete={onToggleTaskCompleted}
        />
      ))}
    </ul>
  );
}
