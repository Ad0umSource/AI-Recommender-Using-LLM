import Link from "next/link";

const copy: Record<string, { title: string; desc: string }> = {
  perfume: {
    title: "Perfume Picker",
    desc: "Answer a few vibe questions → get 3 tailored fragrances with notes and links.",
  },
  summarizer: {
    title: "Summarizer",
    desc: "Paste text or a transcript → get clean bullets and takeaways in seconds.",
  },
  sniper: {
    title: "Sniper Scout",
    desc: "Filters & data views for early movers. (Demo UI now; trading logic later.)",
  },
};

export default function BotDetail({ params }: { params: { slug: string } }) {
  const content = copy[params.slug] ?? {
    title: "Coming Soon",
    desc: "This bot is cooking.",
  };

  return (
    <main className="min-h-screen mx-auto max-w-3xl px-4 py-10">
      <Link href="/bots" className="text-sm text-gray-500 hover:underline">
        ← Back to bots
      </Link>

      <h1 className="text-3xl font-bold mt-3">{content.title}</h1>
      <p className="text-gray-600 mt-2">{content.desc}</p>

      <div className="mt-8 rounded-xl border p-4">
        <p className="text-sm text-gray-500 mb-3">Live demo</p>

        {/* Replace this with real logic later */}
        <form className="flex gap-2">
          <input
            className="flex-1 rounded-lg border px-3 py-2"
            placeholder="Try a prompt here…"
          />
          <button className="rounded-lg bg-black text-white px-4 py-2">
            Run
          </button>
        </form>

        <div className="mt-4 text-sm text-gray-500">
          Output will appear here…
        </div>
      </div>
    </main>
  );
}
