"use client";

import { useEffect, useState } from "react";
import { api } from "./lib/api";

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");

  async function fetchTasks() {
    const response = await api.get("/tasks");
    setTasks(response.data);
  }

  async function createTask() {
    if (!title) return;

    await api.post("/tasks", {
      title,
    });

    setTitle("");
    fetchTasks();
  }

  async function toggleTask(id: number, completed: boolean) {
    await api.patch(`/tasks/${id}`, {
      completed: !completed,
    });

    fetchTasks();
  }

  async function deleteTask(id: number) {
    await api.delete(`/tasks/${id}`);
    fetchTasks();
  }

  useEffect(() => {
    async function loadTasks() {
      try {
        const response = await api.get("/tasks");
        setTasks(response.data);
      } catch (error) {
        console.error(error);
      }
    }

    loadTasks();
  }, []);

  return (
    <main className="max-w-xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6 text-center">Task Manager</h1>

      <div className="flex gap-2 mb-6">
        <input
          className="border p-2 flex-1"
          placeholder="Enter task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button onClick={createTask} className="bg-green-600 text-white px-4">
          Add
        </button>
      </div>

      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="border p-3 flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id, task.completed)}
              />

              <p className={task.completed ? "line-through" : ""}>
                {task.title}
              </p>
            </div>

            <button
              onClick={() => deleteTask(task.id)}
              className="text-red-500"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
