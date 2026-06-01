export default function Page() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-black px-6">
      <nav className="absolute top-0 w-full flex justify-between items-center px-10 py-6 text-sm">
        <div className="font-semibold">Freshgraduate Jobs</div>
        <div className="space-x-6">
          <a href="#" className="hover:opacity-60">Jobs</a>
          <a href="#" className="hover:opacity-60">Companies</a>
          <a href="#" className="hover:opacity-60">Login</a>
        </div>
      </nav>

      <main className="text-center max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-light tracking-tight">
          Freshgraduate Jobs
        </h1>

        <p className="mt-6 text-lg md:text-xl text-gray-600">
          we will guarantee you a job! not even lying!
        </p>

        <div className="mt-10 flex gap-4 justify-center">
          <button className="px-6 py-3 rounded-full bg-black text-white hover:opacity-80 transition">
            Get Started
          </button>
          <button className="px-6 py-3 rounded-full border border-black hover:bg-black hover:text-white transition">
            Learn More
          </button>
        </div>
      </main>

      <footer className="absolute bottom-6 text-xs text-gray-400">
        Built for fresh graduates who are tired of being "entry-level" rejected for 3 years
      </footer>
    </div>
  );
}