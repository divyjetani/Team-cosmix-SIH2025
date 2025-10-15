// src/pages/Calculator.jsx
import { useState } from "react";
import { YANTRAS } from "../data/instruments";

export default function Calculator() {
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [yantraId, setYantraId] = useState(YANTRAS[0].id);
  const [result, setResult] = useState(null);

  function calculateDimensions(e) {
    e.preventDefault();
    const dimensions = `Dimensions for ${yantraId} at Lat: ${latitude}, Lon: ${longitude}: 
      Major scale = ${(latitude * 2).toFixed(2)}m, Minor scale = ${(longitude * 2).toFixed(2)}m`;
    setResult(dimensions);
  }

  return (
    <section className="max-w-lg mx-auto mt-10 p-8 bg-yellow-50 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6 text-blue-800">Dimension Calculator</h2>
      <form onSubmit={calculateDimensions} className="space-y-6">
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-900">Latitude</label>
          <input
            type="number"
            value={latitude}
            onChange={e => setLatitude(e.target.value)}
            required
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            placeholder="Enter latitude"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-900">Longitude</label>
          <input
            type="number"
            value={longitude}
            onChange={e => setLongitude(e.target.value)}
            required
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
            placeholder="Enter longitude"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-gray-900">Select Yantra</label>
          <select
            value={yantraId}
            onChange={e => setYantraId(e.target.value)}
            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5"
          >
            {YANTRAS.map(y => (
              <option key={y.id} value={y.id}>{y.name}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-700 text-white py-2 rounded-lg font-semibold shadow hover:bg-blue-900 transition"
        >
          Calculate
        </button>
      </form>
      {result && (
        <div className="mt-8 p-4 rounded-lg bg-yellow-100 text-yellow-800 font-semibold border border-yellow-300 shadow">
          {result}
        </div>
      )}
    </section>
  );
}
