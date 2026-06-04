import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
      <div className="w-full max-w-xl bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-10 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Project Management Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          A simple task and project tracker built with FastAPI and Next.js.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/login"
            className="rounded-full bg-blue-600 px-6 py-3 text-white font-semibold hover:bg-blue-700 transition-colors"
          >
            Login
          </Link>
          <Link
            href="/projects"
            className="rounded-full border border-gray-300 px-6 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            View Projects
          </Link>
        </div>
      </div>
    </div>
  );
}