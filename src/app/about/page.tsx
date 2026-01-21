export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-blue-600 mb-4">
          📖 About Page
        </h1>
        <p className="text-gray-600 mb-4">
          นี่คือหน้า About - สร้างจาก Static Route
        </p>
        <div className="bg-blue-50 rounded-lg p-4">
          <p className="text-sm text-blue-800">
            <strong>Route:</strong> /about
          </p>
          <p className="text-sm text-blue-800">
            <strong>File:</strong> app/about/page.tsx
          </p>
        </div>
        <a
          href="/"
          className="mt-4 inline-block text-blue-500 hover:underline"
        >
          ← กลับหน้าแรก
        </a>
      </div>
    </div>
  );
}
