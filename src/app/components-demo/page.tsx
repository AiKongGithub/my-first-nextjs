"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

export default function ComponentsDemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">
            🎨 shadcn/ui Components Demo
          </h1>
          <p className="text-slate-600">ทดสอบ Button และ Card</p>
        </div>

        {/* Button Section */}
        <Card>
          <CardHeader>
            <CardTitle>🔘 Button Variants</CardTitle>
            <CardDescription>
              Button มีหลาย variant ให้เลือกใช้
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Row 1: Variants */}
            <div className="flex flex-wrap gap-3">
              <Button variant="default">Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>

            {/* Row 2: Sizes */}
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>

            {/* Row 3: With onClick */}
            <div className="flex gap-3">
              <Button
                onClick={() => alert("สวัสดี! คุณคลิกปุ่มนี้")}
                className="bg-pink-500 hover:bg-pink-600"
              >
                🏰 คลิกเลย!
              </Button>
              <Button variant="outline" disabled>
                Disabled
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Card Section */}
        <div className="grid md:grid-cols-2 gap-4">
          {/* Card 1 */}
          <Card>
            <CardHeader>
              <CardTitle>📚 บทเรียนที่ 1</CardTitle>
              <CardDescription>React Fundamentals</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                เรียนรู้พื้นฐาน React: Components, Props, State
              </p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <span className="text-sm text-slate-500">30 นาที</span>
              <Button size="sm">เริ่มเรียน</Button>
            </CardFooter>
          </Card>

          {/* Card 2 */}
          <Card>
            <CardHeader>
              <CardTitle>📘 บทเรียนที่ 2</CardTitle>
              <CardDescription>TypeScript Basics</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                เรียนรู้ TypeScript: Types, Interfaces, Generics
              </p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <span className="text-sm text-slate-500">45 นาที</span>
              <Button size="sm" variant="secondary">
                เริ่มเรียน
              </Button>
            </CardFooter>
          </Card>

          {/* Card 3 - Pink Theme */}
          <Card className="border-pink-200 bg-pink-50">
            <CardHeader>
              <CardTitle className="text-pink-600">🏰 Pink Castle</CardTitle>
              <CardDescription>Special Card</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-pink-700">
                Card สามารถ customize สีได้ตามต้องการ!
              </p>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-pink-500 hover:bg-pink-600">
                💪 เตรียมพร้อม ฝึกหนัก รบชนะ!
              </Button>
            </CardFooter>
          </Card>

          {/* Card 4 - Stats */}
          <Card>
            <CardHeader>
              <CardTitle>📊 สถิติการเรียน</CardTitle>
              <CardDescription>Progress ของคุณ</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span>บทเรียนที่เรียนแล้ว</span>
                <span className="font-bold">4/8</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full w-1/2"></div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                ดูรายละเอียด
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
