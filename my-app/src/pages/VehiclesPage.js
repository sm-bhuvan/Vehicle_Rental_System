// src/pages/VehiclesPage.js
import Navbar from "../components/Navbar";
import VehicleCard from "../components/VehicleCard";
import cars from "../data/cars";

export default function VehiclesPage() {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-100 min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h1 className="text-3xl font-bold">Available Vehicles</h1>
        <p className="text-gray-500 mb-4">
          Choose from our wide selection of premium rental vehicles
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cars.map((car) => (
            <VehicleCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </div>
  );
}
