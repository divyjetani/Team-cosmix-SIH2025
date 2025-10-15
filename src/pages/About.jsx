// src/pages/About.jsx
export default function About() {
  return (
    <section className="max-w-2xl mx-auto p-8 bg-yellow-50 rounded-lg shadow mt-12">
      <h2 className="text-2xl font-bold mb-4 text-blue-800">About The Project</h2>
      <p className="mb-4 text-gray-700">
        This project is to get Yantra's dementions based on latitude and longitude.
        It showcases various Indian astronomical instruments (Yantras) and provides a calculator to determine their dimensions based on geographic coordinates.
      </p>
      <p className="mb-4 text-gray-600">
        Built by: Team Cosmix<br />
        References: Jantar Mantar, Indian astronomical history.
      </p>
    </section>
  );
}
