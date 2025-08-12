export default function VehicleCard({ car }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="relative">
        <img src={car.image} alt={car.name} className="w-full h-48 object-cover" />
        <span className="absolute top-2 left-2 bg-gray-800 text-white text-xs px-2 py-1 rounded">
          {car.type}
        </span>
        <span className={`absolute top-2 right-2 text-xs px-2 py-1 rounded 
          ${car.status === "Available" ? "bg-green-600" : "bg-red-600"} text-white`}>
          {car.status}
        </span>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold">{car.name}</h3>
        <p className="text-gray-500">{car.brand}</p>
        <div className="flex items-center space-x-2 text-sm text-gray-600 mt-2">
          <span>👥 {car.seats} seats</span>
          <span>⛽ {car.fuel}</span>
          <span>⚙️ {car.transmission}</span>
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {car.features.map((f, idx) => (
            <span key={idx} className="bg-gray-200 text-xs px-2 py-1 rounded">
              {f}
            </span>
          ))}
        </div>
        <p className="text-blue-600 font-bold text-xl mt-3">${car.price}/day</p>
        <div className="flex space-x-2 mt-3">
          <button className="px-4 py-2 border rounded hover:bg-gray-100">View Details</button>
          <button className="px-4 py-2 bg-blue-900 text-white rounded">Book Now</button>
        </div>
      </div>
    </div>
  );
}
