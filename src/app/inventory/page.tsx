
"use client";

import { useState } from "react";

type InventoryItem = {
  item: string;
  quantity: string;
  status: string;
  image?: string;
};

const initialInventory: InventoryItem[] = [
  {
    item: "Raw Lobster Shells",
    quantity: "1,250 kg",
    status: "Available",
  },
  {
    item: "Processed Shells",
    quantity: "450 kg",
    status: "Processing",
  },
  {
    item: "Chitosan",
    quantity: "180 kg",
    status: "Released",
  },
];

function getStatusStyle(status: string) {
  switch (status) {
    case "Available":
      return "bg-blue-100 text-blue-800";
    case "Processing":
      return "bg-amber-100 text-amber-800";
    case "Released":
      return "bg-green-100 text-green-800";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default function InventoryPage() {
  const [inventory, setInventory] = useState(initialInventory);

  function uploadImage(index: number, file?: File) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setInventory((current) =>
        current.map((item, i) =>
          i === index
            ? { ...item, image: reader.result as string }
            : item
        )
      );
    };

    reader.readAsDataURL(file);
  }

  return (
    <main className="min-h-screen bg-[#F5F0E6] p-8 text-[#173B63]">
      <h1 className="text-3xl font-bold">Inventory</h1>

      <p className="mb-8 mt-2 text-[#64748B]">
        Monitor shell materials and chitosan inventory.
      </p>

      <div className="overflow-hidden rounded-xl border border-[#E8DCC5] bg-white shadow-sm">
        <div className="border-b border-[#E8DCC5] p-6">
          <h2 className="text-xl font-bold">Inventory Records</h2>
          <p className="mt-1 text-sm text-gray-500">
            Overview of available materials and quantities.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#E8DCC5] text-[#173B63]">
              <tr>
                <th className="p-4">Material</th>
                <th className="p-4">Image</th>
                <th className="p-4">Quantity</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {inventory.map((item, index) => (
                <tr
                  key={item.item}
                  className="border-b border-gray-100 hover:bg-[#FAF8F3]"
                >
                  <td className="p-4 font-semibold">
                    {item.item}
                  </td>

                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.item}
                          className="h-12 w-16 rounded-lg border object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-32 items-center justify-center rounded-lg bg-gray-100 px-2 text-xs text-gray-500">
                          No file uploaded
                        </div>
                      )}

                      <label className="cursor-pointer rounded-lg bg-[#173B63] px-3 py-2 text-xs font-semibold text-white hover:bg-[#315579]">
                        {item.image ? "Change Image" : "Upload Image"}

                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(event) => {
                            uploadImage(
                              index,
                              event.target.files?.[0]
                            );
                            event.target.value = "";
                          }}
                        />
                      </label>
                    </div>
                  </td>

                  <td className="p-4">
                    {item.quantity}
                  </td>

                  <td className="p-4">
                    <span
                      className={`inline-block rounded-[10px] px-3 py-1.5 text-xs font-semibold ${getStatusStyle(item.status)}`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
