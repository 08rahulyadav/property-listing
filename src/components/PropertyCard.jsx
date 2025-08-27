export default function PropertyCard({ property, setSelected }) {
  return (
    <div
      className="bg-white p-4 rounded-lg shadow hover:shadow-lg cursor-pointer"
      onClick={() => setSelected(property)}
    >
      <h2 className="text-lg font-bold">{property.title}</h2>
      <p className="text-sm text-gray-600">{property.location}</p>
      <p className="text-blue-600 font-semibold mt-2">₹ {property.price}</p>
    </div>
  );
}
