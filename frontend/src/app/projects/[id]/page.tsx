"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import api from "@/lib/api";

interface Task {
  id: number;
  title: string;
  description: string;
  status: string;
  due_date: string;
  assigned_to: number;
}

interface User {
  id: number;
  name: string;
}

export default function ProjectDetails() {
  const { id } = useParams();
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [assignedTo, setAssignedTo] = useState<number | "">("");
  const [dueDate, setDueDate] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (!token) {
      router.push("/login");
      return;
    }

    const loadTasks = async () => {
      try {
        const response = await api.get(`/tasks?project_id=${id}`);
        setTasks(response.data);
      } catch (error: unknown) {
        console.error("Failed to fetch tasks", error);
        if (axios.isAxiosError(error) && error.response?.status === 401) {
          router.push("/login");
        }
      }
    };

    const loadUsers = async () => {
      try {
        const response = await api.get("/users?limit=50");
        setUsers(response.data);
        if (response.data.length > 0) {
          setAssignedTo(response.data[0].id);
        }
      } catch (error: unknown) {
        console.error("Failed to fetch users", error);
      }
    };

    loadTasks();
    loadUsers();
  }, [id, router]);

  const handleStatusChange = async (taskId: number, newStatus: string) => {
    try {
      await api.put(`/tasks/${taskId}/status`, { status: newStatus });
      setTasks((current) => current.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t)));
    } catch (err) {
      console.error("Failed to update task status", err);
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!assignedTo || !dueDate) {
      setErrorMessage("Please select an assignee and due date.");
      return;
    }

    try {
      const response = await api.post("/tasks/", {
        title,
        description,
        project_id: Number(id),
        assigned_to: Number(assignedTo),
        due_date: dueDate,
      });
      setTasks((current) => [
        ...current,
        {
          id: response.data.id,
          title,
          description,
          status: "pending",
          due_date: dueDate,
          assigned_to: Number(assignedTo),
        },
      ]);
      setTitle("");
      setDescription("");
      setDueDate("");
      setIsModalOpen(false);
    } catch (error: unknown) {
      console.error("Failed to create task", error);
      if (axios.isAxiosError(error)) {
        setErrorMessage(error.response?.data?.detail || "Unable to create task.");
      } else {
        setErrorMessage("Unable to create task.");
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => router.push("/projects")}
          className="text-gray-500 hover:text-gray-900 dark:hover:text-white mb-6 flex items-center transition-colors"
        >
          ← Back to Projects
        </button>

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Project Tasks
          </h1>
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-sm transition-colors font-medium"
            onClick={() => setIsModalOpen(true)}
          >
            + Add Task
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700 text-sm font-medium text-gray-500 dark:text-gray-400">
                <th className="p-4">Title</th>
                <th className="p-4">Description</th>
                <th className="p-4">Due Date</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {tasks.map((task) => (
                <tr key={task.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                  <td className="p-4 font-medium text-gray-900 dark:text-white">{task.title}</td>
                  <td className="p-4 text-gray-500 dark:text-gray-400 max-w-xs truncate">{task.description}</td>
                  <td className="p-4 text-gray-500 dark:text-gray-400">{task.due_date || "N/A"}</td>
                  <td className="p-4">
                    <select
                      value={task.status}
                      onChange={(e) => handleStatusChange(task.id, e.target.value)}
                      className={`text-sm rounded-full px-3 py-1 font-medium border-0 appearance-none cursor-pointer
                        ${task.status === 'completed' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' : 
                          task.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' : 
                          'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </td>
                </tr>
              ))}
              {tasks.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-500 dark:text-gray-400">
                    No tasks found for this project.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Create New Task</h2>
              <button
                className="text-gray-500 hover:text-gray-900 dark:text-gray-300"
                onClick={() => setIsModalOpen(false)}
              >
                Close
              </button>
            </div>
            {errorMessage && (
              <div className="mb-4 rounded-lg bg-red-100 px-4 py-3 text-sm text-red-700 dark:bg-red-900/50 dark:text-red-300">
                {errorMessage}
              </div>
            )}
            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  className="mt-2 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                  rows={4}
                  className="mt-2 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Assigned To</label>
                <select
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(Number(e.target.value))}
                  className="mt-2 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                >
                  <option value="">Select user</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      {user.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  required
                  className="mt-2 w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 text-gray-900 dark:border-gray-700 dark:bg-gray-800 dark:text-white"
                />
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  className="rounded-full border border-gray-300 px-5 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="rounded-full bg-blue-600 px-5 py-3 text-white hover:bg-blue-700">
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
