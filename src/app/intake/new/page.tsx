
export default function IntakePage() {
  return (
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">Shell Intake</h1>

      <p className="mb-8 mt-2 text-[#64748B]">
        Record newly collected lobster shells.
      </p>

      <div className="max-w-2xl rounded-lg bg-white p-6 shadow-sm">
        <h2 className="mb-6 text-xl font-bold">New Shell Batch</h2>

        <form className="space-y-5">
          <div>
            <label className="mb-2 block font-medium">Supplier Name</label>
            <input
              type="text"
              placeholder="Enter supplier name"
              className="w-full rounded-lg border border-[#E8DCC5] p-3 text-[#173B63] outline-none focus:border-[#4C78A8]"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Shell Weight (kg)</label>
            <input
              type="number"
              placeholder="Enter weight"
              className="w-full rounded-lg border border-[#E8DCC5] p-3 text-[#173B63] outline-none focus:border-[#4C78A8]"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Collection Date</label>
            <input
              type="date"
              className="w-full rounded-lg border border-[#E8DCC5] p-3 text-[#173B63] outline-none focus:border-[#4C78A8]"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Notes</label>
            <textarea
              placeholder="Additional information..."
              rows={4}
              className="w-full rounded-lg border border-[#E8DCC5] p-3 text-[#173B63] outline-none focus:border-[#4C78A8]"
            />
          </div>

          <button
            type="button"
            className="rounded-lg bg-[#173B63] px-6 py-3 font-semibold text-white hover:bg-[#315579]"
          >
            Submit Batch
          </button>
        </form>
      </div>
    </main>
  );
}
