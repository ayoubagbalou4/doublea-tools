import { useEffect, useMemo, useState } from "react";
import Layout from "./Layout";

/* --------------------------------
   Find every href value in raw HTML
   (href="..." / href='...' / href=value, not data-href)
-------------------------------- */
const parseHrefs = (html) => {
  const regex = /(?<![\w-])href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi;
  const results = [];
  let match;

  while ((match = regex.exec(html)) !== null) {
    const quote =
      match[1] !== undefined ? '"' : match[2] !== undefined ? "'" : "";
    const value = match[1] ?? match[2] ?? match[3];
    const end = match.index + match[0].length;

    results.push({
      start: end - value.length - quote.length * 2,
      end,
      quote,
      original: value,
    });
  }

  return results;
};

/* --------------------------------
   Rebuild HTML with the new values,
   keeping everything else untouched
-------------------------------- */
const buildHtml = (html, links, values) => {
  let output = "";
  let pos = 0;

  links.forEach((link, i) => {
    let value = values[i] ?? link.original;
    let quote = link.quote;

    if (!quote && /[\s"'=<>`]/.test(value)) quote = '"';
    if (quote === '"') value = value.replace(/"/g, "&quot;");
    if (quote === "'") value = value.replace(/'/g, "&#39;");

    output += html.slice(pos, link.start) + quote + value + quote;
    pos = link.end;
  });

  return output + html.slice(pos);
};

export default function HrefEditor() {
  useEffect(() => {
    document.title = "Href Editor";
  }, []);

  const [input, setInput] = useState("");
  const [values, setValues] = useState([]);
  const [search, setSearch] = useState("");
  const [findText, setFindText] = useState("");
  const [replaceText, setReplaceText] = useState("");
  const [copied, setCopied] = useState(false);

  const links = useMemo(() => parseHrefs(input), [input]);

  // Reset edits whenever the HTML changes
  useEffect(() => {
    setValues(links.map((l) => l.original));
  }, [links]);

  const finalHtml = useMemo(
    () => buildHtml(input, links, values),
    [input, links, values]
  );

  const changedCount = links.filter(
    (l, i) => values[i] !== undefined && values[i] !== l.original
  ).length;

  const updateValue = (index, value) => {
    setValues((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const replaceAll = () => {
    if (!findText) return;
    setValues((prev) => prev.map((v) => v.split(findText).join(replaceText)));
  };

  const resetAll = () => setValues(links.map((l) => l.original));

  const copyHtml = async () => {
    if (!finalHtml) return;
    await navigator.clipboard.writeText(finalHtml);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const visible = links
    .map((link, index) => ({ link, index }))
    .filter(({ link, index }) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        link.original.toLowerCase().includes(q) ||
        (values[index] ?? "").toLowerCase().includes(q)
      );
    });

  return (
    <Layout>
      <div className="text-slate-900">
        <main className="w-full px-4 py-8 sm:px-6 lg:px-8">
          {/* Input */}
          <section className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-card">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-900">HTML Input</h3>
                <p className="mt-1 text-sm text-slate-500">
                  Paste the HTML whose href links you want to change
                </p>
              </div>

              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600 ring-1 ring-inset ring-blue-600/15">
                {input.length} characters
              </span>
            </div>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck={false}
              placeholder={`<a href="https://old-site.com/">Home</a>
<a href="https://old-site.com/about">About</a>
<link rel="stylesheet" href="/css/style.css">`}
              className="h-64 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
            />
          </section>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {/* Links */}
            <section className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-card">
              <div className="flex flex-col gap-4 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-slate-900">Links</h3>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600 ring-1 ring-inset ring-emerald-600/15">
                      {links.length} found
                    </span>
                    {changedCount > 0 && (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-600 ring-1 ring-inset ring-amber-600/15">
                        {changedCount} changed
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-slate-500">
                    Type the new link in each input
                  </p>
                </div>

                <button
                  onClick={resetAll}
                  disabled={!changedCount}
                  className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:text-slate-300"
                >
                  Undo all
                </button>
              </div>

              <div className="space-y-4 p-6">
                {/* Find & replace */}
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <p className="mb-2 text-xs font-semibold text-slate-500">
                    Find &amp; replace in all links
                  </p>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <input
                      value={findText}
                      onChange={(e) => setFindText(e.target.value)}
                      placeholder="old-site.com"
                      className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                    <input
                      value={replaceText}
                      onChange={(e) => setReplaceText(e.target.value)}
                      placeholder="new-site.com"
                      className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                    />
                    <button
                      onClick={replaceAll}
                      disabled={!findText || !links.length}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                    >
                      Replace all
                    </button>
                  </div>
                </div>

                {links.length > 0 && (
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search links…"
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                  />
                )}

                {links.length === 0 ? (
                  <div className="flex h-56 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                      ✎
                    </div>
                    <p className="font-medium text-slate-600">No links found</p>
                    <p className="mt-1 text-sm text-slate-400">
                      Paste HTML containing href attributes above
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {visible.map(({ link, index }) => {
                      const value = values[index] ?? link.original;
                      const changed = value !== link.original;

                      return (
                        <div
                          key={`${link.start}-${index}`}
                          className={`rounded-xl border p-3 transition ${
                            changed
                              ? "border-amber-300 bg-amber-50/40"
                              : "border-slate-200 bg-slate-50"
                          }`}
                        >
                          <div className="mb-2 flex items-center gap-3">
                            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white text-xs font-bold text-slate-500 shadow-sm">
                              {index + 1}
                            </div>
                            <p className="min-w-0 flex-1 truncate font-mono text-xs text-slate-400">
                              {link.original || "(empty)"}
                            </p>
                            {changed && (
                              <button
                                onClick={() => updateValue(index, link.original)}
                                className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                              >
                                Undo
                              </button>
                            )}
                          </div>

                          <input
                            value={value}
                            onChange={(e) => updateValue(index, e.target.value)}
                            spellCheck={false}
                            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                          />
                        </div>
                      );
                    })}

                    {visible.length === 0 && (
                      <p className="text-sm text-slate-400">
                        No link matches your search.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </section>

            {/* Output */}
            <section className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-card">
              <div className="flex flex-col gap-4 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-semibold text-slate-900">Final HTML</h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Updates live as you edit the links
                  </p>
                </div>

                <button
                  onClick={copyHtml}
                  disabled={!finalHtml}
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
                >
                  {copied ? (
                    <>
                      <span>✓</span> Copied
                    </>
                  ) : (
                    <>
                      <span>⧉</span> Copy HTML
                    </>
                  )}
                </button>
              </div>

              <div className="flex-1 p-6">
                <textarea
                  value={finalHtml}
                  readOnly
                  spellCheck={false}
                  placeholder="The final HTML will appear here"
                  className="h-full min-h-[24rem] w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700 outline-none placeholder:text-slate-400"
                />
              </div>
            </section>
          </div>
        </main>
      </div>
    </Layout>
  );
}
