
export default function Navbar() {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        {/* Logo */}
        <div className="text-lg font-bold text-slate-900">
          ToolBox
        </div>

        {/* Links */}
        <div className="flex items-center gap-2">
          <a
            href="/domain-filter"
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Domain Filter
          </a>

          <a
            href="/href-extractor"
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Href Extractor
          </a>

          <a
            href="/server-unique"
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Server Unique
          </a>

          <a
            href="/subdomain-generator"
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Subdomain Generator
          </a>

          <a
            href="/subdomain-domain-generator"
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Subdomain Domain Generator
          </a>

          <a
            href="/subdomain-extractor"
            className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
          >
            Subdomain Extractor
          </a>

        </div>

      </div>
    </nav>
  );
}
