type Bot = {
  slug: string;
  name: string;
  tagline: string;
  accent: string; // tailwind color utility for the header block
};

const bots: Bot[] = [
  { slug: "perfume",    name: "Perfume Picker", tagline: "Find a scent that fits your vibe in 60s.",       accent: "bg-pink-100" },
  { slug: "summarizer", name: "Summarizer",     tagline: "Turn long text/videos into key points fast.",   accent: "bg-yellow-100" },
  { slug: "sniper",     name: "Sniper Scout",   tagline: "Surface early movers (manual data-first).",     accent: "bg-blue-100" },
];

export default function BotsPage() {
  return (
    <main className="min-h-screen mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold mb-6">All Bots</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {bots.map((b) => (
          <a
            key={b.slug}
            href={`/bots/${b.slug}`}
            className="block rounded-xl border hover:shadow-md transition"
          >
            <div className={`h-24 ${b.accent} rounded-t-xl`} />
            <div className="p-4">
              <h2 className="font-semibold">{b.name}</h2>
              <p className="text-sm text-gray-600 mt-1">{b.tagline}</p>
            </div>
          </a>
        ))}
      </div>
    </main>
  );
}
