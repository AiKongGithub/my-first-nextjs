import Link from "next/link";

const lessons = [
  { id: 1, title: "React Fundamentals", emoji: "⚛️" },
  { id: 2, title: "TypeScript Basics", emoji: "📘" },
  { id: 3, title: "Next.js Routing", emoji: "🛣️" },
  { id: 4, title: "Tailwind CSS", emoji: "🎨" },
];

export default function LessonsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 to-teal-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          📚 Lessons
        </h1>
        <p className="text-gray-600 mb-4">
          คลิกเพื่อดูรายละเอียดแต่ละบทเรียน (Dynamic Route)
        </p>

        <div className="space-y-3">
          {lessons.map((lesson) => (
            <Link
              key={lesson.id}
              href={`/lessons/${lesson.id}`}
              className="block p-4 bg-green-50 rounded-lg hover:bg-green-100 transition-colors border border-green-200"
            >
              <span className="text-2xl mr-2">{lesson.emoji}</span>
              <span className="text-green-800 font-medium">{lesson.title}</span>
            </Link>
          ))}
        </div>

        <a
          href="/"
          className="mt-6 inline-block text-green-500 hover:underline"
        >
          ← กลับหน้าแรก
        </a>
      </div>
    </div>
  );
}
