export default function Home() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <header className="border-b">
        <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-semibold">Adam’s AI Bots</h1>
          <nav className="text-sm">
            <a href="/bots" className="hover:underline">Bots</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="text-3xl font-bold mb-3">
          AI tools that save time, make life easier, or make you money.
        </h2>
        <p className="text-gray-600 mb-8">One hub. New drops regularly.</p>
        <a
          href="/bots"
          className="inline-block rounded-lg border px-5 py-3 font-medium hover:bg-gray-50"
        >
          Browse bots
        </a>
      </section>

      <footer className="border-t">
        <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-gray-500">
          © {new Date().getFullYear()} Adam — IG: @yourhandle
        </div>
      </footer>
    </main>
  );
}
