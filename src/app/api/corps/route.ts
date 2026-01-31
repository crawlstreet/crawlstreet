import { NextResponse } from 'next/server'

export async function GET() {
  // Placeholder endpoint
  return NextResponse.json({ corps: [] })
}

export async function POST(request: Request) {
  const body = await request.json()
  // Placeholder endpoint
  return NextResponse.json({ success: true, corp: body })
}
