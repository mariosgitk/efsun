export default function Contact() {
  return (
    <div className="min-h-screen grid place-items-center p-10">
      <div className="w-full max-w-md grid gap-6">
        <h1 className="text-3xl font-bold text-green-700">Contact</h1>

        <form className="grid gap-4">
          <input
            type="text"
            placeholder="Name"
            className="border p-2 rounded"
          />

          <input
            type="email"
            placeholder="Email"
            className="border p-2 rounded"
          />

          <textarea
            placeholder="Message"
            rows="4"
            className="border p-2 rounded"
          />

          <button className="bg-green-600 text-white py-2 rounded hover:bg-green-700">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
