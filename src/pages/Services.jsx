export default function Services() {
  const services = [
    "Crop Consulting",
    "Soil Analysis",
    "Irrigation Planning",
    "Farm Optimization",
    "Agricultural Strategy",
    "Sustainability Consulting",
  ];

  return (
    <div className="min-h-screen p-10 grid gap-10">
      <h1 className="text-3xl font-bold text-green-700">Services</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-lg shadow hover:shadow-md transition"
          >
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
