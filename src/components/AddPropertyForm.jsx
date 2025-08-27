import { useState } from "react";

export default function AddPropertyForm({ onAdd, onClose }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    location: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({ ...form, id: Date.now() });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg w-[400px] flex flex-col gap-4"
      >
       <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center 
               border-b-2 border-gray-200 pb-2">
  🏡 Add Property
</h2>

        <input
          type="text"
          placeholder="Title"
          className="border p-2 rounded"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Description"
          className="border p-2 rounded"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Price"
          className="border p-2 rounded"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Location"
          className="border p-2 rounded"
          value={form.location}
          onChange={(e) => setForm({ ...form, location: e.target.value })}
          required
        />
        <div className="flex gap-3">
  {/* Save Button */}
  <button
    type="submit"
    className="bg-gradient-to-r from-green-500 to-green-700 
               text-white px-5 py-2 rounded-lg shadow-md 
               hover:from-green-600 hover:to-green-800 
               hover:scale-105 active:scale-95 
               transition-all duration-300"
  >
    💾 Save
  </button>

  {/* Cancel Button */}
  <button
    type="button"
    onClick={onClose}
    className="bg-gradient-to-r from-gray-400 to-gray-600 
               text-white px-5 py-2 rounded-lg shadow-md 
               hover:from-gray-500 hover:to-gray-700 
               hover:scale-105 active:scale-95 
               transition-all duration-300"
  >
    ❌ Cancel
  </button>
</div>
      </form>
    </div>
  );
}
