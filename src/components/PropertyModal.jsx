export default function PropertyModal({ property, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg w-[400px]">
        <h2 className="text-xl font-bold mb-2">{property.title}</h2>
        <p className="text-gray-700">{property.description}</p>
        <p className="text-blue-600 font-bold mt-4">₹ {property.price}</p>
        <p className="text-sm text-gray-600">{property.location}</p>
        <button
  onClick={onClose}
  className="mt-4 bg-gradient-to-r from-red-500 to-red-700 
             text-white px-5 py-2 rounded-lg shadow-md 
             hover:from-red-600 hover:to-red-800 
             hover:scale-105 active:scale-95 
             transition-all duration-300"
>
  ❎ Close
</button>
      </div>
    </div>
  );
}
