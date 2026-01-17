const LoginPage = ({ isAuthenticated, onLogin, onLogout, userName }) => (
  <section className="space-y-6">
    <header className="space-y-2">
      <p className="text-sm text-slate-500">Access</p>
      <h1 className="text-2xl font-semibold">Login</h1>
      <p className="text-slate-600">
        Sign in with Microsoft single sign-on to access your workspace.
      </p>
    </header>

    <div className="rounded-lg border bg-white p-6 shadow-sm">
      {isAuthenticated ? (
        <div className="space-y-3">
          <p className="text-sm text-slate-600">
            You are signed in{userName ? ` as ${userName}` : ""}.
          </p>
          <button
            type="button"
            onClick={onLogout}
            className="rounded-md border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-50"
          >
            Sign out
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-sm text-slate-600">
            Use your Microsoft account to continue.
          </p>
          <button
            type="button"
            onClick={onLogin}
            className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Login with Microsoft
          </button>
        </div>
      )}
    </div>
  </section>
);

export default LoginPage;
