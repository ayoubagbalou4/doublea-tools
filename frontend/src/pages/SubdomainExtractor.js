import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Layout from "./Layout";

export default function SubdomainExtractor() {
    const [input, setInput] = useState(``);

    const [copied, setCopied] = useState(false);

    const results = useMemo(() => {
        return input
            .split(/\r?\n/)
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line) => {
                // Extract everything after "return@"
                const match = line.match(/return@(.+)/i);

                return match ? match[1].trim() : null;
            })
            .filter(Boolean);
    }, [input]);

    const copyResults = async () => {
        if (!results.length) return;

        await navigator.clipboard.writeText(
            results.join("\n")
        );

        setCopied(true);

        setTimeout(() => {
            setCopied(false);
        }, 1500);
    };

    const clearAll = () => {
        setInput("");
        setCopied(false);
    };

    return (
        <Layout>
            <div className="min-h-screen bg-slate-50 text-slate-900">

                <main className="mx-auto max-w-6xl px-6 py-10">

                    {/* Input */}
                    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                        <div className="mb-4 flex items-center justify-between">

                            <div>
                                <h2 className="font-semibold text-slate-900">
                                    Input
                                </h2>

                                <p className="mt-1 text-sm text-slate-500">
                                    Paste one line per entry
                                </p>
                            </div>

                            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                                {input
                                    .split(/\r?\n/)
                                    .filter((line) => line.trim()).length}{" "}
                                lines
                            </span>

                        </div>

                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={`return@example.subdomain.com
return@test.example.com`}
                            className="h-80 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                        />

                    </section>


                    {/* Results */}
                    <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                        {/* Result Header */}
                        <div className="flex flex-col gap-4 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

                            <div>
                                <div className="flex items-center gap-3">

                                    <h2 className="font-semibold text-slate-900">
                                        Extracted Subdomains
                                    </h2>

                                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                                        {results.length} found
                                    </span>

                                </div>

                                <p className="mt-1 text-sm text-slate-500">
                                    The part after return@ has been extracted.
                                </p>
                            </div>

                            <div className="flex gap-2">

                                <button
                                    onClick={clearAll}
                                    className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                                >
                                    Clear
                                </button>

                                <button
                                    onClick={copyResults}
                                    disabled={!results.length}
                                    className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 transition hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
                                >
                                    {copied ? "✓ Copied" : "⧉ Copy All"}
                                </button>

                            </div>

                        </div>

                        {/* Results */}
                        <div className="p-6">

                            {results.length === 0 ? (
                                <div className="flex h-56 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">

                                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                                        ↗
                                    </div>

                                    <p className="font-medium text-slate-600">
                                        No subdomains found
                                    </p>

                                    <p className="mt-1 text-sm text-slate-400">
                                        Paste lines containing return@ above.
                                    </p>

                                </div>
                            ) : (
                                <div className="overflow-hidden rounded-xl border border-slate-200">

                                    {results.map((result, index) => (
                                        <div
                                            key={`${result}-${index}`}
                                            className={`flex items-center gap-4 px-4 py-3 transition hover:bg-slate-50 ${index !== results.length - 1
                                                ? "border-b border-slate-100"
                                                : ""
                                                }`}
                                        >

                                            {/* Number */}
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-500">
                                                {index + 1}
                                            </div>

                                            {/* Result */}
                                            <span className="break-all font-mono text-sm text-slate-700">
                                                {result}
                                            </span>

                                        </div>
                                    ))}

                                </div>
                            )}

                        </div>
                    </section>

                    {/* Hint */}
                    <div className="mt-6 text-center text-sm text-slate-400">
                        💡 Example:{" "}
                        <span className="font-mono">
                            return@example.com
                        </span>{" "}
                        →{" "}
                        <span className="font-mono text-slate-600">
                            example.com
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