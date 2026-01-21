"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { useCounterStore } from "@/stores/useCounterStore";
import { useTodoStore } from "@/stores/useTodoStore";

export default function ZustandDemoPage() {
  // ดึง state และ actions จาก Counter Store
  const { count, increment, decrement, reset } = useCounterStore();

  // ดึง state และ actions จาก Todo Store
  const { todos, addTodo, toggleTodo, removeTodo, clearCompleted } = useTodoStore();

  // Local state สำหรับ input
  const [newTodo, setNewTodo] = useState("");

  const handleAddTodo = () => {
    if (newTodo.trim()) {
      addTodo(newTodo.trim());
      setNewTodo("");
    }
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 to-purple-200 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-violet-800 mb-2">
            🐻 Zustand Demo
          </h1>
          <p className="text-violet-600">State Management แบบง่ายๆ</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Counter Demo */}
          <Card>
            <CardHeader>
              <CardTitle>🔢 Counter Store</CardTitle>
              <CardDescription>ตัวอย่าง state แบบง่าย</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-6xl font-bold text-violet-600 mb-6">
                {count}
              </div>
              <div className="flex justify-center gap-2">
                <Button variant="outline" size="lg" onClick={decrement}>
                  -
                </Button>
                <Button variant="outline" size="lg" onClick={reset}>
                  Reset
                </Button>
                <Button size="lg" onClick={increment}>
                  +
                </Button>
              </div>
            </CardContent>
            <CardFooter className="justify-center">
              <p className="text-sm text-slate-500">
                State ถูกเก็บใน Zustand Store
              </p>
            </CardFooter>
          </Card>

          {/* Code Example */}
          <Card>
            <CardHeader>
              <CardTitle>📝 วิธีใช้งาน</CardTitle>
              <CardDescription>โค้ดตัวอย่าง</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="bg-slate-900 text-green-400 p-4 rounded-lg text-xs overflow-x-auto">
{`// 1. สร้าง Store
const useCounterStore = create((set) => ({
  count: 0,
  increment: () => set((s) => ({
    count: s.count + 1
  })),
}));

// 2. ใช้งานใน Component
const { count, increment } = useCounterStore();

// 3. แสดงผล & เรียก action
<p>{count}</p>
<button onClick={increment}>+</button>`}
              </pre>
            </CardContent>
          </Card>

          {/* Todo Demo */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>✅ Todo Store</CardTitle>
              <CardDescription>
                ตัวอย่าง state แบบ array - {completedCount}/{todos.length} เสร็จแล้ว
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Add Todo */}
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
                  placeholder="เพิ่ม todo ใหม่..."
                  className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
                />
                <Button onClick={handleAddTodo}>เพิ่ม</Button>
              </div>

              {/* Todo List */}
              <div className="space-y-2">
                {todos.map((todo) => (
                  <div
                    key={todo.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border ${
                      todo.completed
                        ? "bg-green-50 border-green-200"
                        : "bg-white border-slate-200"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                      className="w-5 h-5 rounded"
                    />
                    <span
                      className={`flex-1 ${
                        todo.completed
                          ? "text-green-700 line-through"
                          : "text-slate-700"
                      }`}
                    >
                      {todo.text}
                    </span>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeTodo(todo.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      ลบ
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="justify-between">
              <span className="text-sm text-slate-500">
                {todos.length} รายการ
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={clearCompleted}
                disabled={completedCount === 0}
              >
                ลบที่เสร็จแล้ว ({completedCount})
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Back Link */}
        <div className="text-center">
          <Button variant="link" asChild>
            <a href="/">← กลับหน้าแรก</a>
          </Button>
        </div>
      </div>
    </div>
  );
}
