export default function Home() {
  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="max-w-2xl text-center grid gap-6">
        <h1 className="text-4xl font-bold text-green-700">
          Efsun Agricultural Consulting
        </h1>

        <p className="text-green-200">
          Technical consulting services for modern agriculture, helping farmers
          improve productivity and sustainability.
        </p>

        <button className="justify-self-center bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
          Learn More
        </button>
      </div>
    </div>
  );
}
