//- src/app/api/auth/refresh-token/route.ts

import { AccessTokenKey, RefreshTokenKey } from "@/lib/app"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const cookieStore = await cookies()
  const refreshToken = cookieStore.get(RefreshTokenKey)?.value

  if (!refreshToken) {
    return NextResponse.json({ message: "No refresh token" }, { status: 401 })
  }

  const url = process.env.CONFIG_API_URL || "http://localhost:8080"
  const res = await fetch(url + "/auth/refresh-token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken }),
  })

  if (!res.ok) {
    cookieStore.delete(AccessTokenKey)
    cookieStore.delete(RefreshTokenKey)
    return NextResponse.json({ message: "Refresh token expired" }, { status: 401 })
  }

  const data = await res.json()
  const isSecure =
    req.headers.get("x-forwarded-proto") === "https" ||
    new URL(req.url).protocol === "https:"

  ;(await cookies()).set(AccessTokenKey, data.record.accessToken, {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax",
    path: "/",
  })

  ;(await cookies()).set(RefreshTokenKey, data.record.refreshToken, {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax",
    path: "/",
  })

  return NextResponse.json({ success: true })
}
