"use client";

import { trpc } from "@/lib/trpc-client";
import { useEffect, useState } from "react";

type Task = {
  id: string;
  title: string;
  completed: boolean;
};

export default function TaskList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");

  async function loadTasks() {
    const data = await trpc.task.getAll.query();
    setTasks(data);
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleCreate(e: React.SubmitEvent) {
    e.preventDefault();
    await trpc.task.create.mutate({ title });
    setTitle("");
    loadTasks();
  }

  async function handleToggle(id: string) {
    await trpc.task.toggle.mutate({ id });
    loadTasks();
  }

  async function handleDelete(id: string) {
    await trpc.task.delete.mutate({ id });
    loadTasks();
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg">
      <h1 className="text-xl font-semibold mb-4">
        Next.js + tRPC Task Manager
      </h1>

      <form onSubmit={handleCreate} className="flex gap-2 mb-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task..."
          className="flex-1 px-3 py-2 border rounded-md outline-none focus:ring-2 focus:ring-black/20"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-black text-white rounded-md hover:opacity-90 transition"
        >
          Add
        </button>
      </form>

      <ul className="space-y-2">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between border rounded-md px-3 py-2"
          >
            <span
              onClick={() => handleToggle(task.id)}
              className={`cursor-pointer ${
                task.completed ? "line-through text-gray-500" : ""
              }`}
            >
              {task.title}
            </span>

            <button
              onClick={() => handleDelete(task.id)}
              className="text-sm text-red-500 hover:underline"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
