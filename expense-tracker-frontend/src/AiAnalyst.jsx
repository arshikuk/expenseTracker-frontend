const AiAnalyst = () => (
  <section className="space-y-6">
    <header className="space-y-2">
      <p className="text-sm text-slate-500">Home</p>
      <h1 className="text-2xl font-semibold">AI Analyst</h1>
      <p className="text-slate-600">
        Your AI analyst workspace will appear here once the subcontent is ready.
      </p>
    </header>

    <div className="grid gap-4 md:grid-cols-2">
      <div className="rounded-lg border bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold">Insights</h2>
        <p className="mt-2 text-sm text-slate-600">
          Placeholder for AI-driven insights and summaries.
        </p>
      </div>
      <div className="rounded-lg border bg-white p-5 shadow-sm">
        <h2 className="text-base font-semibold">Alerts</h2>
        <p className="mt-2 text-sm text-slate-600">
          Placeholder for anomaly detection and spending alerts.
        </p>
      </div>
    </div>

    <div className="rounded-lg border bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold">Upcoming Actions</h2>
      <p className="mt-2 text-sm text-slate-600">
        Subcontent coming soon. This space will host recommended next steps.
      </p>
    </div>
  </section>
);

export default AiAnalyst;
