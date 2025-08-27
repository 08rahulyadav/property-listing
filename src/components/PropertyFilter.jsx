import { useState } from "react";

export default function PropertyFilter({ properties, setFiltered }) {
  const [minPrice, setMinPrice] = useState("");

  const handleFilter = () => {
    const result = properties.filter(
      (p) => (!minPrice || p.price >= Number(minPrice))
    );
    setFiltered(result);
  };

  return (
    <div className="flex gap-4 items-center">
      <input
        type="number"
        placeholder="Min Price"
        className="border p-2 rounded"
        value={minPrice}
        onChange={(e) => setMinPrice(e.target.value)}
      />
      <button
  onClick={handleFilter}
  className="bg-gradient-to-r from-blue-600 to-purple-600 
             text-white px-5 py-2 rounded-lg shadow-md 
             hover:from-blue-700 hover:to-purple-700 
             hover:scale-105 active:scale-95 
             transition-all duration-300"
>
  🔍 Filter
</button>
    </div>
  );
}
