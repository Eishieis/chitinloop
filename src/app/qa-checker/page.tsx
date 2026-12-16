
export default function QACheckerPage() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">AI Quality Check</h1>

      <p className="mb-8 mt-2 text-[#64748B]">
        Upload lobster shell photos for quality assessment.
      </p>

      <div className="max-w-2xl rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-bold">Upload Shell Image</h2>

        <input
          type="file"
          accept="image/*"
          className="w-full rounded-lg border border-[#E8DCC5] p-4"
        />

        <div className="mt-6 rounded-lg bg-[#F5F0E6] p-5">
          <h3 className="font-bold">Quality Grades</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>Grade A — High quality</li>
            <li>Grade B — Good quality</li>
            <li>Grade C — Lower quality</li>
            <li>Reject — Does not meet requirements</li>
          </ul>
        </div>

        <p className="mt-5 text-sm text-[#64748B]">
          Every AI grading result must be reviewed by a QA operator.
        </p>

        <button
          type="button"
          className="mt-5 rounded-lg bg-[#173B63] px-6 py-3 font-semibold text-white hover:bg-[#315579]"
        >
          Check Image
        </button>
      </div>
    </main>
  );
}
