import { Card, CardContent } from "@/components/ui/card"
import { type PropsWithChildren } from "react"
import AnimatedBackground from "@/components/custom/animated-background"

export default function AuthCardLayout({
  children,
  title,
  description,
}: PropsWithChildren<{
  name?: string
  title?: string
  description?: string
}>) {
  return (
    <div className="relative flex min-h-svh items-center justify-center bg-gradient-to-b from-red-700 to-red-100">
      <AnimatedBackground />
      <div className="relative z-10 w-full max-w-md px-4 sm:px-6 md:px-0">
        <Card className="rounded-3xl shadow-xl">
          <CardContent className="p-10 flex flex-col items-center gap-6">
            {/* Logo SMK */}
            <div className="flex aspect-square size-25 items-center justify-center rounded-md">
              <img
                src="/gambar/smkn-logo.png"
                alt="Logo Jadwalin"
                className="w-35 h-35 object-contain"
              />
            </div>

            {/* Judul & deskripsi */}
            <div className="text-center">
              <h1 className="text-2xl font-bold text-red-600">
                {title ?? "Jadwalin"}
              </h1>
              <p className="text-gray-500 text-sm mt-2">
                {description ??
                  "Simpan, kelola, dan akses jadwal kegiatan\nkapan saja, di mana saja"}
              </p>
            </div>

            {/* Form login */}
            <div className="w-full flex flex-col gap-4">{children}</div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}