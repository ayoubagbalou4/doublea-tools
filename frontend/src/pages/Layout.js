import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Icon from "../components/Icon";
import { findTool } from "../tools";

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const tool = findTool(pathname);

  return (
    <div className="min-h-screen">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />

      <div className="min-h-screen lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/70 backdrop-blur-xl">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              onClick={() => setMenuOpen(true)}
              className="-ml-1 rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <Icon name="menu" className="h-5 w-5" />
            </button>

            <nav className="flex min-w-0 items-center gap-1.5 text-sm">
              <Link to="/" className="text-slate-500 transition hover:text-slate-900">
                Tools
              </Link>
              {tool && (
                <>
                  <Icon name="chevron" className="h-3.5 w-3.5 shrink-0 text-slate-300" />
                  <span className="truncate font-medium text-slate-900">
                    {tool.name}
                  </span>
                </>
              )}
            </nav>
          </div>
        </header>

        {/* Page heading */}
        {tool && (
          <div className="px-4 pt-8 sm:px-6 lg:px-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-glow">
                <Icon name={tool.icon} className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">
                  {tool.name}
                </h1>
                <p className="mt-1 text-[15px] text-slate-500">
                  {tool.description}
                </p>
              </div>
            </div>
          </div>
        )}

        <main>{children}</main>
      </div>
    </div>
  );
}
