import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Layout from "./Layout";

export default function DomainFilter() {
  const [allDomains, setAllDomains] = useState("");
  const [removeDomains, setRemoveDomains] = useState("");
  const [copied, setCopied] = useState(false);

  const normalizeDomains = (text) => {
    return text
      .split(/\r?\n/)
      .map((domain) => domain.trim().toLowerCase())
      .filter(Boolean);
  };

  const originalDomains = useMemo(
    () => normalizeDomains(allDomains),
    [allDomains]
  );

  const domainsToRemove = useMemo(
    () => normalizeDomains(removeDomains),
    [removeDomains]
  );

  const filteredDomains = useMemo(() => {
    const removeSet = new Set(domainsToRemove);

    return originalDomains.filter(
      (domain) => !removeSet.has(domain)
    );
  }, [originalDomains, domainsToRemove]);

  const removedCount =
    originalDomains.length - filteredDomains.length;

  const handleCopy = async () => {
    if (!filteredDomains.length) return;

    await navigator.clipboard.writeText(
      filteredDomains.join("\n")
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const handleClear = () => {
    setAllDomains("");
    setRemoveDomains("");
    setCopied(false);
  };

  return (

    <Layout>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        {/* Main */}
        <main className="mx-auto max-w-7xl px-6 py-10">          

          {/* Input Cards */}
          <div className="grid gap-6 lg:grid-cols-2">
            {/* All domains */}
            <DomainCard
              title="All Domains"
              description="Paste your complete domain list"
              count={originalDomains.length}
              countClass="bg-blue-50 text-blue-700"
            >
              <textarea
                value={allDomains}
                onChange={(e) => setAllDomains(e.target.value)}
                placeholder={`google.com
facebook.com
youtube.com
amazon.com
example.com`}
                className="h-80 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
              />
            </DomainCard>

            {/* Remove domains */}
            <DomainCard
              title="Domains to Remove"
              description="Domains that should be excluded"
              count={domainsToRemove.length}
              countClass="bg-red-50 text-red-600"
            >
              <textarea
                value={removeDomains}
                onChange={(e) => setRemoveDomains(e.target.value)}
                placeholder={`facebook.com
example.com`}
                className="h-80 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-500/10"
              />
            </DomainCard>
          </div>

          {/* Result */}
          <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {/* Result Header */}
            <div className="flex flex-col gap-4 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="font-semibold text-slate-900">
                    Filtered Domains
                  </h3>

                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                    {filteredDomains.length} remaining
                  </span>
                </div>

                <p className="mt-1 text-sm text-slate-500">
                  Your cleaned domain list
                </p>
              </div>

              <button
                onClick={handleCopy}
                disabled={!filteredDomains.length}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
              >
                {copied ? (
                  <>
                    <span>✓</span>
                    Copied
                  </>
                ) : (
                  <>
                    <span>⧉</span>
                    Copy Results
                  </>
                )}
              </button>
            </div>

            {/* Result Body */}
            <div className="p-6">
              <div className="relative">
                <textarea
                  readOnly
                  value={filteredDomains.join("\n")}
                  placeholder="Your filtered domains will appear here..."
                  className="h-96 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700 outline-none placeholder:text-slate-400"
                />

                {filteredDomains.length > 0 && (
                  <div className="pointer-events-none absolute bottom-4 right-4 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-500 shadow-sm">
                    {filteredDomains.length} domains
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Footer Hint */}
          <div className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-400">
            <span>💡</span>
            <span>
              Use one domain per line. Matching is case-insensitive.
            </span>
          </div>
        </main>
      </div>
    </Layout>
  );
}

/* --------------------------------
   Domain Card
-------------------------------- */

function DomainCard({
  title,
  description,
  count,
  countClass,
  children,
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-semibold text-slate-900">
            {title}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {description}
          </p>
        </div>

        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${countClass}`}
        >
          {count} domains
        </span>
      </div>

      {children}
    </section>
  );
}

/* --------------------------------
   Stats
-------------------------------- */

function StatCard({
  label,
  value,
  icon,
  variant = "default",
}) {
  const variants = {
    default: {
      icon: "bg-blue-50 text-blue-600",
      value: "text-slate-900",
    },

    danger: {
      icon: "bg-red-50 text-red-600",
      value: "text-red-600",
    },

    success: {
      icon: "bg-emerald-50 text-emerald-600",
      value: "text-emerald-600",
    },
  };

  const style = variants[variant];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">
          {label}
        </p>

        <div
          className={`flex h-9 w-9 items-center justify-center rounded-lg text-lg font-bold ${style.icon}`}
        >
          {icon}
        </div>
      </div>

      <p className={`mt-3 text-3xl font-bold ${style.value}`}>
        {value}
      </p>
    </div>
  );
}