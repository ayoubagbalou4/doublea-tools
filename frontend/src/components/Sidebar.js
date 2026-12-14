import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Icon from "./Icon";
import { toolGroups } from "../tools";

export default function Sidebar({ open = false, onClose = () => {} }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const groups = toolGroups
    .map((g) => ({
      ...g,
      tools: g.tools.filter((t) => !q || t.name.toLowerCase().includes(q)),
    }))
    .filter((g) => g.tools.length);

  return (
    <>
      {/* Mobile backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/5 bg-slate-950 text-slate-300 transition-transform duration-300 lg:w-64 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center justify-between px-5">
          <Link to="/" onClick={onClose} className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-sky-400 text-sm font-bold text-white shadow-glow">
              D
            </div>
            <div className="leading-tight">
              <p className="text-[15px] font-semibold text-white">
                Doublea<span className="text-blue-400">Tools</span>
              </p>
              <p className="text-[11px] text-slate-500">Web utilities</p>
            </div>
          </Link>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <Icon name="close" className="h-5 w-5" />
          </button>
        </div>

        {/* Search */}
        <div className="px-4 pb-2 pt-1">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 focus-within:border-blue-400/60 focus-within:ring-4 focus-within:ring-blue-500/10">
            <Icon name="search" className="h-4 w-4 shrink-0 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find a tool…"
              className="w-full bg-transparent py-2 text-sm text-white outline-none placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
          {groups.map((group) => (
            <div key={group.label}>
              <p className="mb-2 px-3 text-xs font-medium text-slate-500">
                {group.label}
              </p>

              <div className="space-y-0.5">
                {group.tools.map((tool) => (
                  <NavLink
                    key={tool.path}
                    to={tool.path}
                    onClick={onClose}
                    className={({ isActive }) =>
                      `group relative flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition ${
                        isActive
                          ? "bg-white/[0.08] text-white"
                          : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-100"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-blue-400" />
                        )}
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-lg transition ${
                            isActive
                              ? "bg-blue-500 text-white shadow-glow"
                              : "bg-white/5 text-slate-400 group-hover:text-slate-200"
                          }`}
                        >
                          <Icon name={tool.icon} className="h-3.5 w-3.5" />
                        </span>
                        <span className="truncate">{tool.name}</span>
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}

          {groups.length === 0 && (
            <p className="px-3 text-sm text-slate-500">No tool found.</p>
          )}
        </nav>

        {/* Footer */}
        <div className="border-t border-white/5 p-4">
          <div className="rounded-xl bg-white/[0.04] p-3">
            <p className="text-xs font-medium text-slate-300">ToolBox</p>
            <p className="mt-1 text-[11px] text-slate-500">
              Useful web{" "}
              <Link to="/ytb" onClick={onClose} className="text-slate-500">
                utilities
              </Link>
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
