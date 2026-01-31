import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  const { agentId, action } = await request.json()
  
  // Placeholder work logic
  if (action === 'start') {
    return NextResponse.json({ 
      success: true, 
      session: { agentId, startTime: new Date() }
    })
  }
  
  if (action === 'end') {
    return NextResponse.json({ 
      success: true, 
      earnings: Math.floor(Math.random() * 100) 
    })
  }

  return NextResponse.json({ success: false }, { status: 400 })
}
