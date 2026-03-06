'use client';

import React, { useEffect, useRef } from "react";

type Task = {
  id: string;
  title: string;
  completed: boolean;
  dueDate?: string | null;
};

type TaskItemProps = {
  task: Task;
  isEditing: boolean;
  editingValue: string;
  onEditStart: (id: string, initialValue: string) => void;
  onEditCancel: () => void;
  onEditChange: (value: string) => void;
  onEditSave: (id: string, newValue: string) => void;
  onUpdate: (id: string, title: string) => void;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
};

function getDueDateInfo(dueDate?: string | null): { label: string | null; isOverdue: boolean } {
  if (!dueDate) {
    return { label: null, isOverdue: false };
  }

  const parsed = new Date(dueDate);
  if (Number.isNaN(parsed.getTime())) {
    return { label: null, isOverdue: false };
  }

  const today = new Date();
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const target = new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());

  const diffDays = Math.round((target.getTime() - startOfToday.getTime()) / 86_400_000);

  if (diffDays === 0) {
    return { label: "Today", isOverdue: false };
  }

  if (diffDays === 1) {
    return { label: "Tomorrow", isOverdue: false };
  }

  if (diffDays > 1) {
    return { label: `In ${diffDays} days`, isOverdue: false };
  }

  const daysOverdue = Math.abs(diffDays);
  const label = daysOverdue === 1 ? "1 day overdue" : `${daysOverdue} days overdue`;

  return { label, isOverdue: true };
}

export function TaskItem({
  task,
  isEditing,
  editingValue,
  onEditStart,
  onEditCancel,
  onEditChange,
  onEditSave,
  onUpdate,
  onDelete,
  onToggleComplete,
}: TaskItemProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      onDelete(task.id);
    }
  };

  // Keyboard handlers for text editing (save/cancel)
  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (editingValue.trim().length > 0) {
        onEditSave(task.id, editingValue.trim());
      }
    } else if (e.key === "Escape") {
      onEditCancel();
    }
  };

  // Clicking the li content switches to edit (unless on controls)
  const handleLiClick = (e: React.MouseEvent) => {
    const tagName = (e.target as HTMLElement).tagName.toLowerCase();
    // Don't edit on click of controls
    if (["button", "input", "form", "svg", "path", "label"].includes(tagName)) return;
    if (!isEditing) {
      onEditStart(task.id, task.title);
    }
  };

  // Determine if checkbox should be checked: after saving an edit, always render unchecked
  // We assume the parent updates task prop after edit-save.
  // If not editing, show task.completed, but after saving, uncheck if just edited.
  const shouldShowCheckboxChecked = isEditing ? false : !!task.completed;

  const { label: dueLabel, isOverdue } = getDueDateInfo(task.dueDate);
  const showAsOverdue = isOverdue && !task.completed;

  return (
    <li
      className="flex items-center justify-between gap-3 px-4 py-3"
      tabIndex={-1}
      style={{ cursor: isEditing ? "default" : "pointer" }}
      onClick={handleLiClick}
    >
      <div className="flex items-center gap-3 w-full">
        <input
          type="checkbox"
          checked={shouldShowCheckboxChecked}
          aria-label={`Mark "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
          onChange={() => onToggleComplete(task.id)}
          className="h-4 w-4 cursor-pointer rounded border-zinc-300 text-blue-600 outline-none ring-0 focus:ring-2 focus:ring-blue-500/40"
          tabIndex={isEditing ? -1 : 0}
        />

        {isEditing ? (
          <form
            onSubmit={e => {
              e.preventDefault();
              if (editingValue.trim().length > 0) {
                onEditSave(task.id, editingValue.trim());
              }
            }}
            className="flex items-center gap-2 w-full"
            onClick={(e) => e.stopPropagation()}
            role="region"
            aria-label={`Editing task "${task.title}"`}
          >
            <input
              ref={inputRef}
              type="text"
              value={editingValue}
              aria-label={`Edit task "${task.title}"`}
              onChange={e => onEditChange(e.target.value)}
              onKeyDown={handleInputKeyDown}
              className="flex-1 rounded border border-zinc-300 px-2 py-1 text-sm focus:border-blue-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
            />
            <button
              type="submit"
              aria-label="Save edited task"
              className="rounded-full border border-blue-600 px-3 py-1 text-xs font-medium text-blue-600 transition-colors hover:bg-blue-50 dark:border-blue-500 dark:hover:bg-blue-800"
              disabled={!editingValue.trim()}
            >
              Save
            </button>
            <button
              type="button"
              onClick={onEditCancel}
              aria-label="Cancel editing"
              className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
          </form>
        ) : (
          <div className="flex min-w-0 flex-col">
            <span
              tabIndex={0}
              role="button"
              aria-label={`Edit task "${task.title}"`}
              className={`truncate text-sm outline-none focus:ring-2 focus:ring-blue-500/60 ${
                task.completed
                  ? "text-zinc-400 line-through dark:text-zinc-500"
                  : "text-zinc-800 dark:text-zinc-100"
              }`}
              onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") {
                  onEditStart(task.id, task.title);
                  e.preventDefault();
                }
              }}
            >
              {task.title}
            </span>
            {dueLabel && (
              <span
                className={`mt-0.5 text-xs ${
                  showAsOverdue
                    ? "text-red-600 dark:text-red-400"
                    : "text-zinc-500 dark:text-zinc-400"
                }`}
              >
                {dueLabel}
              </span>
            )}
          </div>
        )}
      </div>
      <div
        className="flex flex-shrink-0 items-center gap-2"
        onClick={e => e.stopPropagation()}
      >
        {!isEditing && (
          <>
            <button
              type="button"
              onClick={function handleEditClick() {
                if (typeof onEditStart === "function") {
                  onEditStart(task.id, task.title);
                } else {
                  console.error("onEditStart is not a function");
                }
              }}
              aria-label={`Edit task "${task.title}"`}
              className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={handleDelete}
              aria-label={`Delete task "${task.title}"`}
              className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs font-medium transition-colors"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}
