export default function Home() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-4xl font-bold">Task Manager</h1>
      <p className="mt-4">Welcome to Full Stack Project</p>

      <div className="mt-6 space-x-4">
        <a href="/signup" className="bg-blue-500 text-white px-4 py-2 rounded">
          Signup
        </a>

        <a href="/login" className="bg-green-500 text-white px-4 py-2 rounded">
          Login
        </a>
      </div>
    </div>
  );
}