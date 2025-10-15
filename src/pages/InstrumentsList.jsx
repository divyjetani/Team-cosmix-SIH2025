// src/pages/InstrumentsList.jsx
import { YANTRAS } from "../data/instruments";
import { Link } from "react-router-dom";

export default function InstrumentsList() {
  return (
    <section className="container mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold mb-8 text-blue-800">Astronomical Instruments (Yantras)</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {YANTRAS.map(instr => (
          <Link to={`/instruments/${instr.id}`}>
          <div key={instr.id} className="max-w-sm rounded-lg border border-gray-200 shadow hover:shadow-lg transition bg-white flex flex-col items-center">
            <img src={instr.img} alt={instr.name} className="h-52 w-full object-contain rounded-t-lg" />
            <hr className=" border-gray-300 w-full"/>
            <div className="p-4 flex-1 flex flex-col">
              <h3 className="mb-2 text-2xl font-bold tracking-tight text-blue-900">
                {instr.name}
              </h3>
              <p className="mb-3 text-gray-700">{instr.description}</p>
              <span className="text-sm text-gray-500">Seen in: {instr.locations.join(", ")}</span>
            </div>
          </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
