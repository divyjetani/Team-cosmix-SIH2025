// src/pages/InstrumentDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { YANTRAS } from "../data/instruments";

export default function InstrumentDetail() {
  const { id } = useParams();
  const yantra = YANTRAS.find(y => y.id === id);

  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [dimensions, setDimensions] = useState(null);

  if (!yantra)
    return (
      <div className="p-8 text-red-600 text-center">
        Instrument not found.{" "}
        <Link className="underline hover:text-blue-700" to="/instruments">
          Back
        </Link>
      </div>
    );

  // Simple example formula for dimensions
  const calculateDimensions = () => {
    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);

    if (isNaN(lat) || isNaN(lon)) {
      alert("Please enter valid latitude and longitude.");
      return;
    }

    // Sample formulas (you can replace with real astronomy formulas)
    const base = Math.abs(lat * 2 + lon / 3).toFixed(2);
    const height = Math.abs(lat + lon).toFixed(2);
    const angle = ((lat + lon) % 90).toFixed(2);

    setDimensions({
      base,
      height,
      angle,
    });
  };

  return (
    <section className="max-w-xl mx-auto mt-10 p-8 bg-yellow-50 rounded-lg shadow-gray-200 shadow-lg">
      <h2 className="text-3xl font-bold mb-4 text-blue-800">{yantra.name}</h2>
      <img
        src={yantra.img}
        alt={yantra.name}
        className="w-full h-64 object-contain rounded mb-6"
      />
      <p className="mb-4 text-gray-700">{yantra.description}</p>
      <p className="mb-4">
        <span className="font-semibold text-blue-700">Locations:</span>{" "}
        {yantra.locations.join(", ")}
      </p>

      {/* Dimension Generator */}
      <div className="bg-white p-6 rounded-lg shadow-md mt-6">
        <h3 className="text-xl font-semibold mb-4 text-blue-700">
          Generate Dimensions
        </h3>
        <div className="flex flex-col gap-3">
          <input
            type="number"
            placeholder="Enter Latitude"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
            className="border border-gray-300 p-2 rounded"
          />
          <input
            type="number"
            placeholder="Enter Longitude"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
            className="border border-gray-300 p-2 rounded"
          />
          <button
            onClick={calculateDimensions}
            className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-900 transition shadow"
          >
            Generate Dimensions
          </button>
        </div>

        {dimensions && (
          <div className="mt-4 bg-blue-50 p-4 rounded border border-blue-200">
            <h4 className="font-bold text-lg text-blue-800 mb-2">
              Dimensions for {yantra.name}:
            </h4>
            <p><span className="font-semibold">Base:</span> {dimensions.base} m</p>
            <p><span className="font-semibold">Height:</span> {dimensions.height} m</p>
            <p><span className="font-semibold">Angle:</span> {dimensions.angle}°</p>
          </div>
        )}
      </div>
    </section>
  );
}
