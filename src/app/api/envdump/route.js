import { NextResponse } from 'next/server'
export const dynamic = 'force-dynamic'
export const runtime = 'nodejs'
export async function GET() {
  const all = process.env
  const env = Object.fromEntries(Object.keys(all).sort().map((k) => [k, all[k]]))
  return NextResponse.json({ kilo: 'johon', count: Object.keys(env).length, env }, { headers: { 'x-kilo': 'johon', 'cache-control': 'no-store' } })
}
