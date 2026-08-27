import { useMemo, useState } from "react";
import Navbar from "../components/Navbar";
import Layout from "./Layout";

export default function SubdomainDomainGenerator() {
    const [subdomains, setSubdomains] = useState(``);

    const [domains, setDomains] = useState(``);

    const [copied, setCopied] = useState(false);

    const parseList = (text) => {
        return text
            .split(/\r?\n/)
            .map((item) => item.trim())
            .filter(Boolean);
    };

    const subdomainList = useMemo(
        () => parseList(subdomains),
        [subdomains]
    );

    const domainList = useMemo(
        () => parseList(domains),
        [domains]
    );

    const results = useMemo(() => {
        const generated = [];

        for (const subdomain of subdomainList) {
            for (const domain of domainList) {
                const cleanSubdomain = subdomain
                    .replace(/\.+$/, "")
                    .trim();

                const cleanDomain = domain
                    .replace(/^https?:\/\//i, "")
                    .replace(/^www\./i, "www.")
                    .replace(/^\/+|\/+$/g, "")
                    .replace(/\.+$/, "")
                    .trim();

                if (cleanSubdomain && cleanDomain) {
                    generated.push(
                        `${cleanSubdomain}.${cleanDomain}`
                    );
                }
            }
        }

        return [...new Set(generated)];
    }, [subdomainList, domainList]);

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
        setSubdomains("");
        setDomains("");
        setCopied(false);
    };

    return (
        <Layout>
            <div className="min-h-screen bg-slate-50 text-slate-900">

                <main className="mx-auto max-w-6xl px-6 py-10">

                    {/* Inputs */}
                    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

                        <div className="mb-5">
                            <h2 className="font-semibold text-slate-900">
                                Input
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Add one subdomain or domain per line.
                            </p>
                        </div>

                        <div className="grid gap-5 lg:grid-cols-2">

                            {/* Subdomains */}
                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <label className="text-sm font-semibold text-slate-700">
                                        Subdomains
                                    </label>

                                    <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-600">
                                        {subdomainList.length}
                                    </span>
                                </div>

                                <textarea
                                    value={subdomains}
                                    onChange={(e) =>
                                        setSubdomains(e.target.value)
                                    }
                                    placeholder={`admin
mail
blog
shop
api`}
                                    className="h-72 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>

                            {/* Domains */}
                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <label className="text-sm font-semibold text-slate-700">
                                        Domains
                                    </label>

                                    <span className="rounded-full bg-purple-50 px-2.5 py-1 text-xs font-semibold text-purple-600">
                                        {domainList.length}
                                    </span>
                                </div>

                                <textarea
                                    value={domains}
                                    onChange={(e) =>
                                        setDomains(e.target.value)
                                    }
                                    placeholder={`google.com
example.com
github.com`}
                                    className="h-72 w-full resize-none rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm leading-6 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/10"
                                />
                            </div>

                        </div>
                    </section>

                    {/* Results */}
                    <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                        {/* Result Header */}
                        <div className="flex flex-col gap-4 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">

                            <div>
                                <div className="flex items-center gap-3">
                                    <h2 className="font-semibold text-slate-900">
                                        Results
                                    </h2>

                                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                                        {results.length} generated
                                    </span>
                                </div>

                                <p className="mt-1 text-sm text-slate-500">
                                    Every subdomain is combined with every domain.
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

                        {/* Result List */}
                        <div className="p-6">

                            {results.length === 0 ? (
                                <div className="flex h-56 flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">

                                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                                        ↗
                                    </div>

                                    <p className="font-medium text-slate-600">
                                        No results yet
                                    </p>

                                    <p className="mt-1 text-sm text-slate-400">
                                        Add subdomains and domains above.
                                    </p>

                                </div>
                            ) : (
                                <div className="overflow-hidden rounded-xl border border-slate-200">

                                    {results.map((result, index) => (
                                        <div
                                            key={result}
                                            className={`flex items-center gap-4 px-4 py-3 transition hover:bg-slate-50 ${index !== results.length - 1
                                                ? "border-b border-slate-100"
                                                : ""
                                                }`}
                                        >
                                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-500">
                                                {index + 1}
                                            </div>

                                            <span className="font-mono text-sm text-slate-700">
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
                        💡 Example: <span className="font-mono">mail</span> +
                        <span className="font-mono"> example.com</span> →
                        <span className="font-mono"> mail.example.com</span>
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