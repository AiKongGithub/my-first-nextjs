"use client";

import { useState } from "react";

interface ChecklistItem {
  id: number;
  task: string;
  completed: boolean;
}

export default function TohFrameworkWelcome() {
  const [checklist, setChecklist] = useState<ChecklistItem[]>([
    { id: 1, task: "React Fundamentals", completed: true },
    { id: 2, task: "TypeScript Basics", completed: true },
    { id: 3, task: "Next.js Structure", completed: true },
    { id: 4, task: "Notion Progress Tracking", completed: true },
    { id: 5, task: "Component Props & State", completed: false },
    { id: 6, task: "React Hooks (useState, useEffect)", completed: false },
    { id: 7, task: "API Integration", completed: false },
    { id: 8, task: "Toh Framework Pattern", completed: false },
  ]);

  const toggleTask = (id: number) => {
    setChecklist(
      checklist.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const completedCount = checklist.filter((item) => item.completed).length;
  const totalCount = checklist.length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  // Calculate days until course
  const courseDate = new Date("2026-01-24");
  const today = new Date();
  const daysUntil = Math.ceil((courseDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-pink-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full border-4 border-pink-200">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-2">🏰</div>
          <h1 className="text-2xl font-bold text-pink-500">Pink House Academy</h1>
        </div>

        {/* Welcome Section */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            ยินดีต้อนรับสู่ Toh Framework
          </h2>
          <p className="text-gray-600">
            🎓 นักเรียน: <span className="font-bold text-pink-600">ท่านแม่ทัพ KongNoCode</span>
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-gray-700">📊 ความคืบหน้า</span>
            <span className="text-lg font-bold text-pink-600">{percentage}%</span>
          </div>
          <div className="w-full bg-pink-100 rounded-full h-4 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-500 transition-all duration-500 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1 text-right">
            {completedCount} / {totalCount} รายการ
          </p>
        </div>

        {/* Checklist */}
        <div className="mb-6">
          <h3 className="text-sm font-semibold text-green-600 mb-3 flex items-center gap-2">
            ✅ สิ่งที่เตรียมมาแล้ว:
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {checklist.map((item) => (
              <label
                key={item.id}
                className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition-all duration-200 ${
                  item.completed
                    ? "bg-green-50 border border-green-200"
                    : "bg-gray-50 border border-gray-200 hover:bg-pink-50"
                }`}
              >
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleTask(item.id)}
                  className="w-5 h-5 rounded text-pink-500 focus:ring-pink-400"
                />
                <span
                  className={`text-sm ${
                    item.completed
                      ? "text-green-700 line-through"
                      : "text-gray-700"
                  }`}
                >
                  {item.task}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Target Date */}
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">🎯 เป้าหมาย:</p>
              <p className="font-bold text-pink-600">เรียน อ.โต 24 ม.ค. 2026</p>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{daysUntil}</div>
              <div className="text-xs text-gray-500">วันที่เหลือ</div>
            </div>
          </div>
        </div>

        {/* Motivational Quote */}
        <div className="text-center">
          <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
            💪 "เตรียมพร้อม ฝึกหนัก รบชนะ!"
          </p>
        </div>

        {/* Status Badge */}
        {percentage >= 50 && (
          <div className="mt-4 text-center">
            <span className="inline-block px-4 py-2 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-full text-sm font-bold shadow-lg">
              🌟 นักเรียนเตรียมตัวมาดี!
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
