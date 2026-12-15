
export default function IntakePage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8 text-black">
      <h1 className="text-3xl font-bold">Shell Intake</h1>

      <p className="mb-8 mt-2 text-gray-700">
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
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Shell Weight (kg)</label>
            <input
              type="number"
              placeholder="Enter weight"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Collection Date</label>
            <input
              type="date"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">Notes</label>
            <textarea
              placeholder="Additional information..."
              rows={4}
              className="w-full rounded-lg border p-3"
            />
          </div>

          <button
            type="button"
            className="rounded-lg bg-green-800 px-6 py-3 font-semibold text-white hover:bg-green-900"
          >
            Submit Batch
          </button>
        </form>
      </div>
    </main>
  );
}
