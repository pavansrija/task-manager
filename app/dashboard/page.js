export default function Dashboard() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-4xl font-bold">Dashboard</h1>
      <p className="mt-4">Login Successful 🎉</p>

      <a
        href="/"
        className="inline-block mt-6 bg-red-500 text-white px-4 py-2 rounded"
      >
        Logout
      </a>
    </div>
  );
}