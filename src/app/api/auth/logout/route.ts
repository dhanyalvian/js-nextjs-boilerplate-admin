//- src/app/api/auth/logout/route.ts

import { AccessTokenKey, RefreshTokenKey } from "@/lib/app"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function POST() {
  const cookieStore = await cookies()
  cookieStore.delete(AccessTokenKey)
  cookieStore.delete(RefreshTokenKey)

  return NextResponse.json({ success: true })
}
