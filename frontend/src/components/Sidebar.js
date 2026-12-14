
import { Link, NavLink } from "react-router-dom";

export default function Sidebar() {
  const links = [
    {
      path: "/domain-filter",
      name: "Domain Filter",
      icon: "◎",
    },
    {
      path: "/code-snippets",
      name: "Code Snippets",
      icon: "✦",
    },
    {
      path: "/href-extractor",
      name: "Href Extractor",
      icon: "↗",
    },
    {
      path: "/href-editor",
      name: "Href Editor",
      icon: "✎",
    },

    {
      path: "/subdomain-generator",
      name: "Subdomain Generator",
      icon: "✦",
    },
    {
      path: "/subdomain-domain-generator",
      name: "Subdomain Collect",
      icon: "⊕",
    },
    {
      path: "/subdomain-extractor",
      name: "Subdomain Extractor",
      icon: "⌕",
    },
    {
      path: "/server-unique",
      name: "Server Unique",
      icon: "◈",
    },
  ];

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white">

      {/* Logo */}
      <div className="flex h-16 items-center border-b border-slate-200 px-5">
        <div className="flex items-center gap-3">

          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-sm shadow-blue-600/20">
              D
            </div>
          </Link>

          <div>
            <h1 className="text-sm font-bold text-slate-900">
              Doublea<span className="text-blue-600">Tools</span>
            </h1>

            <p className="text-[10px] text-slate-400">
              Web Utilities
            </p>
          </div>

        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-5">

        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Tools
        </p>

        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive
                ? "bg-blue-50 text-blue-600"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {/* Icon */}
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm transition ${isActive
                    ? "bg-blue-100 text-blue-600"
                    : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                    }`}
                >
                  {link.icon}
                </div>

                {/* Name */}
                <span className="truncate">
                  {link.name}
                </span>

                {/* Active indicator */}
                {isActive && (
                  <div className="ml-auto h-1.5 w-1.5 rounded-full bg-blue-600" />
                )}
              </>
            )}
          </NavLink>
        ))}

      </nav>

      {/* Footer */}
      <div className="border-t border-slate-200 p-4">

        <div className="rounded-xl bg-slate-50 p-3">
          <p className="text-xs font-medium text-slate-700">
            ToolBox
          </p>

          <p className="mt-1 text-[11px] text-slate-400">
            Useful web <Link to="/ytb" className="flex items-center gap-3"> utilities </Link>
          </p>
        </div>

      </div>

    </aside>
  );
}
