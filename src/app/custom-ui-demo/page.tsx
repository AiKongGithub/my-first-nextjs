"use client";

import {
  PinkButton,
  PinkCard,
  PinkCardHeader,
  PinkCardContent,
  PinkCardFooter,
  PinkBadge,
} from "@/components/pink-house";

export default function CustomUIDemoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-purple-50 p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-pink-600 mb-2">
            🏰 Pink House UI Components
          </h1>
          <p className="text-gray-600">Custom Components แบบ Toh Framework Pattern</p>
        </div>

        {/* PinkButton Demo */}
        <PinkCard variant="bordered">
          <PinkCardHeader
            icon="🔘"
            title="PinkButton"
            subtitle="ปุ่มสไตล์ Pink House"
          />
          <PinkCardContent className="space-y-4">
            {/* Variants */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Variants:</p>
              <div className="flex flex-wrap gap-3">
                <PinkButton variant="solid">Solid</PinkButton>
                <PinkButton variant="outline">Outline</PinkButton>
                <PinkButton variant="ghost">Ghost</PinkButton>
                <PinkButton variant="gradient">Gradient</PinkButton>
              </div>
            </div>

            {/* Sizes */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Sizes:</p>
              <div className="flex flex-wrap items-center gap-3">
                <PinkButton size="sm">Small</PinkButton>
                <PinkButton size="md">Medium</PinkButton>
                <PinkButton size="lg">Large</PinkButton>
              </div>
            </div>

            {/* With onClick */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Interactive:</p>
              <PinkButton
                variant="gradient"
                size="lg"
                onClick={() => alert("🏰 ยินดีต้อนรับสู่ Pink House!")}
              >
                💪 คลิกเลย!
              </PinkButton>
            </div>
          </PinkCardContent>
        </PinkCard>

        {/* PinkCard Demo */}
        <div>
          <h2 className="text-xl font-bold text-pink-600 mb-4">🃏 PinkCard Variants</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <PinkCard variant="default">
              <PinkCardHeader icon="📦" title="Default" subtitle="สไตล์พื้นฐาน" />
              <PinkCardContent>
                <p>Card แบบ default มีขอบบางๆ สีชมพู</p>
              </PinkCardContent>
            </PinkCard>

            <PinkCard variant="bordered">
              <PinkCardHeader icon="🔲" title="Bordered" subtitle="ขอบหนา" />
              <PinkCardContent>
                <p>Card มีขอบหนาเน้นความชัดเจน</p>
              </PinkCardContent>
            </PinkCard>

            <PinkCard variant="elevated">
              <PinkCardHeader icon="⬆️" title="Elevated" subtitle="มีเงา" />
              <PinkCardContent>
                <p>Card มีเงาสีชมพูอ่อนๆ ดูลอยขึ้นมา</p>
              </PinkCardContent>
            </PinkCard>

            <PinkCard variant="gradient">
              <PinkCardHeader icon="🌈" title="Gradient" subtitle="ไล่สี" />
              <PinkCardContent>
                <p>Card พื้นหลังไล่สีชมพู-ม่วง</p>
              </PinkCardContent>
            </PinkCard>
          </div>
        </div>

        {/* PinkBadge Demo */}
        <PinkCard variant="elevated">
          <PinkCardHeader
            icon="🏷️"
            title="PinkBadge"
            subtitle="ป้ายกำกับสถานะต่างๆ"
          />
          <PinkCardContent className="space-y-4">
            {/* Variants */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Variants:</p>
              <div className="flex flex-wrap gap-2">
                <PinkBadge variant="default">Default</PinkBadge>
                <PinkBadge variant="success" icon="✅">Success</PinkBadge>
                <PinkBadge variant="warning" icon="⚠️">Warning</PinkBadge>
                <PinkBadge variant="error" icon="❌">Error</PinkBadge>
                <PinkBadge variant="info" icon="ℹ️">Info</PinkBadge>
              </div>
            </div>

            {/* Sizes */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Sizes:</p>
              <div className="flex flex-wrap items-center gap-2">
                <PinkBadge size="sm">Small</PinkBadge>
                <PinkBadge size="md">Medium</PinkBadge>
                <PinkBadge size="lg">Large</PinkBadge>
              </div>
            </div>

            {/* Real Usage */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">ตัวอย่างใช้งานจริง:</p>
              <div className="flex flex-wrap gap-2">
                <PinkBadge variant="success" icon="🎓">Phase 2 Complete</PinkBadge>
                <PinkBadge variant="info" icon="📅">24 ม.ค. 2026</PinkBadge>
                <PinkBadge variant="default" icon="🏰">Pink House</PinkBadge>
              </div>
            </div>
          </PinkCardContent>
        </PinkCard>

        {/* Combined Example */}
        <PinkCard variant="gradient">
          <PinkCardHeader
            icon="🏰"
            title="Pink House Academy"
            subtitle="ตัวอย่างการใช้งานรวม"
          />
          <PinkCardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span>สถานะการเรียน</span>
                <PinkBadge variant="success" icon="✅">เสร็จแล้ว</PinkBadge>
              </div>
              <div className="flex items-center justify-between">
                <span>คะแนน</span>
                <PinkBadge variant="info" size="lg">⭐ 100/100</PinkBadge>
              </div>
            </div>
          </PinkCardContent>
          <PinkCardFooter className="flex justify-end gap-2">
            <PinkButton variant="outline" size="sm">ดูรายละเอียด</PinkButton>
            <PinkButton variant="gradient" size="sm">ไปต่อ →</PinkButton>
          </PinkCardFooter>
        </PinkCard>

        {/* Back Link */}
        <div className="text-center">
          <PinkButton variant="ghost" onClick={() => window.location.href = "/"}>
            ← กลับหน้าแรก
          </PinkButton>
        </div>
      </div>
    </div>
  );
}
