const UploadReceipt = () => (
  <section className="space-y-6">
    <header className="space-y-2">
      <p className="text-sm text-slate-500">Documents</p>
      <h1 className="text-2xl font-semibold">Upload a Receipt</h1>
      <p className="text-slate-600">
        Send receipts for AI extraction and categorization.
      </p>
    </header>

    <div className="rounded-lg border border-dashed bg-white p-8 text-center shadow-sm">
      <p className="text-sm font-medium text-slate-700">
        Drag and drop receipts here, or click to browse.
      </p>
      <p className="mt-2 text-sm text-slate-500">
        Upload tools will be added once subcontent is provided.
      </p>
    </div>

    <div className="rounded-lg border bg-white p-5 shadow-sm">
      <h2 className="text-base font-semibold">Processing Queue</h2>
      <p className="mt-2 text-sm text-slate-600">
        Subcontent coming soon. This area will list recent uploads.
      </p>
    </div>
  </section>
);

export default UploadReceipt;
