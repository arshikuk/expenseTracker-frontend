const Statement = () => (
  <section className="space-y-6">
    <header className="space-y-2">
      <p className="text-sm text-slate-500">Statements</p>
      <h1 className="text-2xl font-semibold">Statement</h1>
      <p className="text-slate-600">
        Review monthly statements and AI summaries in one place.
      </p>
    </header>

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-lg border bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold">Latest Statement</h2>
        <p className="mt-2 text-sm text-slate-600">
          Subcontent coming soon. A statement preview will appear here.
        </p>
      </div>
      <div className="rounded-lg border bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold">AI Summary</h2>
        <p className="mt-2 text-sm text-slate-600">
          Placeholder for automated highlights and trends.
        </p>
      </div>
    </div>

    <div className="rounded-lg border bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold">History</h2>
      <p className="mt-2 text-sm text-slate-600">
        Subcontent coming soon. Historical statements will live here.
      </p>
    </div>
  </section>
);

export default Statement;
