
import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Layout from "./Layout";

export default function HrefExtractor() {
  const [input, setInput] = useState("");
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const extractedLinks = useMemo(() => {
    if (!input.trim()) return [];

    const results = [];
    const regex = /href\s*=\s*["']([^"']+)["']/gi;

    let match;

    while ((match = regex.exec(input)) !== null) {
      results.push(match[1].trim());
    }

    return [...new Set(results)];
  }, [input]);

  const copyLink = async (link, index) => {
    await navigator.clipboard.writeText(link);

    setCopiedIndex(index);

    setTimeout(() => {
      setCopiedIndex(null);
    }, 1500);
  };

  const copyAll = async () => {
    if (!extractedLinks.length) return;

    await navigator.clipboard.writeText(
      extractedLinks.join("\n")
    );

    setCopiedAll(true);

    setTimeout(() => {
      setCopiedAll(false);
    }, 1500);
  };

  const clearAll = () => {
    setInput("");
    setCopiedIndex(null);
    setCopiedAll(false);
  };

  return (
    <Layout>
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Main */}
      <main className="mx-auto max-w-6xl px-6 py-10">
        

        {/* Input */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-slate-900">
                HTML Input
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Paste your HTML or text containing href attributes
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
              {input.length} characters
            </span>
          </div>

          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`<a href="https://www.w3schools.com">Visit W3Schools</a>
<a href="https://www.google.com">Visit Google</a>
<a href="https://github.com">Visit GitHub</a>`}
            className="h-72 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
          />
        </section>

        

        {/* Results */}
        <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Header */}
          <div className="flex flex-col gap-4 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="font-semibold text-slate-900">
                  Extracted Links
                </h3>

                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                  {extractedLinks.length} found
                </span>
              </div>

              <p className="mt-1 text-sm text-slate-500">
                Click Copy to copy an individual URL
              </p>
            </div>

            <button
              onClick={copyAll}
              disabled={!extractedLinks.length}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
            >
              {copiedAll ? (
                <>
                  <span>✓</span>
                  Copied All
                </>
              ) : (
                <>
                  <span>⧉</span>
                  Copy All
                </>
              )}
            </button>
          </div>

          {/* Results */}
          <div className="p-6">
            {extractedLinks.length === 0 ? (
              <div className="flex h-56 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                  ↗
                </div>

                <p className="font-medium text-slate-600">
                  No links found
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  Paste HTML containing href attributes above
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {extractedLinks.map((link, index) => (
                  <div
                    key={`${link}-${index}`}
                    className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3 transition hover:border-blue-200 hover:bg-blue-50/30"
                  >
                    {/* Number */}
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-slate-500 shadow-sm">
                      {index + 1}
                    </div>

                    {/* URL */}
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-mono text-sm text-slate-700">
                        {link}
                      </p>
                    </div>

                    {/* Copy */}
                    <button
                      onClick={() => copyLink(link, index)}
                      className="shrink-0 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 active:scale-95"
                    >
                      {copiedIndex === index ? (
                        <span className="text-emerald-600">
                          ✓ Copied
                        </span>
                      ) : (
                        "Copy"
                      )}
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Footer hint */}
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400">
          <span>💡</span>
          <span>
            Supports both single and double quotes around href values.
          </span>
        </div>
      </main>
    </div>
    </Layout>
  );
}

/* --------------------------------
   Stat Card
-------------------------------- */

function StatCard({ label, value, icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {label}
        </p>

        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
          {icon}
        </div>
      </div>

      <p className="mt-3 text-3xl font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
}
