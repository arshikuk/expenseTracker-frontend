import { BrowserRouter, Routes, Route, Navigate, NavLink } from "react-router-dom";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "./authConfig";
import AiAnalyst from "./AiAnalyst";
import UploadReceipt from "./UploadReceipt";
import Statement from "./Statement";
import LoginPage from "./LoginPage";

const navItems = [
  { label: "AI Analyst", path: "/ai-analyst" },
  { label: "Upload Receipt", path: "/upload-receipt" },
  { label: "Statement", path: "/statement" },
  { label: "Login", path: "/login" },
];

const baseLinkClass = "rounded-md px-3 py-2 text-sm font-medium transition";
const inactiveLinkClass = "text-slate-600 hover:text-slate-900 hover:bg-slate-100";
const activeLinkClass = "bg-slate-900 text-white";

function App() {
  const { instance, accounts } = useMsal();
  const isAuthenticated = accounts.length > 0;

  const handleLogin = () => {
    instance.loginPopup(loginRequest).catch((e) => console.error(e));
  };

  const handleLogout = () => {
    instance.logoutPopup().catch((e) => console.error(e));
  };

  const renderNavLink = (item, orientation = "horizontal") => (
    <NavLink
      key={item.path}
      to={item.path}
      className={({ isActive }) =>
        `${baseLinkClass} ${isActive ? activeLinkClass : inactiveLinkClass} ${
          orientation === "vertical" ? "w-full text-left" : ""
        }`
      }
    >
      {item.label}
    </NavLink>
  );

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <header className="border-b bg-white">
          <div className="mx-auto flex flex-wrap items-center justify-between gap-4 px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold">AI Finance Tracker</span>
              <span className="text-xs text-slate-500">Expense Portal</span>
            </div>
            <nav className="flex flex-wrap items-center gap-2">
              {navItems.map((item) => renderNavLink(item))}
            </nav>
            <div className="flex items-center gap-2">
              {isAuthenticated ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-md border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:border-red-300 hover:bg-red-50"
                >
                  Sign out
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleLogin}
                  className="rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Sign in
                </button>
              )}
            </div>
          </div>
        </header>

        <div className="mx-auto flex flex-col md:flex-row">
          <aside className="border-b bg-white px-4 py-6 md:min-h-[calc(100vh-80px)] md:w-56 md:border-b-0 md:border-r">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
              Navigation
            </p>
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => renderNavLink(item, "vertical"))}
            </nav>
          </aside>

          <main className="flex-1 px-6 py-8">
            <Routes>
              <Route path="/" element={<Navigate to="/ai-analyst" replace />} />
              <Route path="/ai-analyst" element={<AiAnalyst />} />
              <Route path="/upload-receipt" element={<UploadReceipt />} />
              <Route path="/statement" element={<Statement />} />
              <Route
                path="/login"
                element={
                  <LoginPage
                    isAuthenticated={isAuthenticated}
                    onLogin={handleLogin}
                    onLogout={handleLogout}
                    userName={accounts[0]?.name || accounts[0]?.username}
                  />
                }
              />
              <Route path="*" element={<Navigate to="/ai-analyst" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
