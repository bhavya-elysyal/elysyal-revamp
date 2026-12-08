import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export function GET() {
  return NextResponse.json({ kilo: 'johon', live: true, ts: new Date().toISOString(), host: process.env.VERCEL_URL ?? 'local' })
}
