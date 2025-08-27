import { useEffect, useState } from "react";
import PropertyCard from "../components/PropertyCard";
import PropertyFilter from "../components/PropertyFilter";
import PropertyModal from "../components/PropertyModal";
import AddPropertyForm from "../components/AddPropertyForm";

export default function Home() {
  const [properties, setProperties] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selected, setSelected] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    // dummy API
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=6")
      .then((res) => res.json())
      .then((data) =>
        setProperties(
          data.map((item) => ({
            id: item.id,
            title: item.title,
            description: item.body,
            price: Math.floor(Math.random() * 5000) + 1000,
            location: "Delhi NCR",
          }))
        )
      );
  }, []);

  useEffect(() => {
    setFiltered(properties);
  }, [properties]);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">🏡 Property Listings</h1>
        <button
          onClick={() => setShowForm(true)}
          className="bg-gradient-to-r from-blue-600 to-blue-800 
             text-white px-5 py-2 rounded-lg shadow-md 
             hover:from-blue-700 hover:to-blue-900 
             hover:scale-105 active:scale-95 
             transition-all duration-300 flex items-center gap-2"
        >
          ➕ Add Property
        </button>
      </div>

      <PropertyFilter properties={properties} setFiltered={setFiltered} />

      <div className="grid md:grid-cols-3 gap-6 mt-6">
        {filtered.map((p) => (
          <PropertyCard key={p.id} property={p} setSelected={setSelected} />
        ))}
      </div>

      {selected && (
        <PropertyModal property={selected} onClose={() => setSelected(null)} />
      )}

      {showForm && (
        <AddPropertyForm
          onAdd={(newProperty) => setProperties([...properties, newProperty])}
          onClose={() => setShowForm(false)}
        />
      )}
    </div>
  );
}
