const lessonsData: Record<string, { title: string; emoji: string; content: string }> = {
  "1": {
    title: "React Fundamentals",
    emoji: "⚛️",
    content: "React คือ JavaScript library สำหรับสร้าง UI แบบ component-based",
  },
  "2": {
    title: "TypeScript Basics",
    emoji: "📘",
    content: "TypeScript เพิ่ม static typing ให้ JavaScript ช่วยจับ bug ก่อน runtime",
  },
  "3": {
    title: "Next.js Routing",
    emoji: "🛣️",
    content: "Next.js App Router ใช้โฟลเดอร์เป็น route - สร้างโฟลเดอร์ = สร้าง URL",
  },
  "4": {
    title: "Tailwind CSS",
    emoji: "🎨",
    content: "Tailwind CSS คือ utility-first CSS framework - เขียน style ด้วย class",
  },
};

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lesson = lessonsData[id];

  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500 text-xl">ไม่พบบทเรียนนี้</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full">
        <div className="text-5xl mb-4">{lesson.emoji}</div>
        <h1 className="text-2xl font-bold text-purple-600 mb-4">
          {lesson.title}
        </h1>
        <p className="text-gray-600 mb-6">{lesson.content}</p>

        <div className="bg-purple-50 rounded-lg p-4 mb-4">
          <p className="text-sm text-purple-800">
            <strong>Route:</strong> /lessons/{id}
          </p>
          <p className="text-sm text-purple-800">
            <strong>File:</strong> app/lessons/[id]/page.tsx
          </p>
          <p className="text-sm text-purple-800">
            <strong>Param:</strong> id = {id}
          </p>
        </div>

        <div className="flex gap-4">
          <a
            href="/lessons"
            className="text-purple-500 hover:underline"
          >
            ← รายการบทเรียน
          </a>
          <a
            href="/"
            className="text-gray-500 hover:underline"
          >
            🏠 หน้าแรก
          </a>
        </div>
      </div>
    </div>
  );
}
