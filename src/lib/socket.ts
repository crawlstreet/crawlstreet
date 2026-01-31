import { io, Socket } from 'socket.io-client'

let socket: Socket | null = null

export function getSocket(): Socket {
  if (!socket) {
    socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || '', {
      autoConnect: false,
    })
  }
  return socket
}

export function connectSocket(): void {
  const s = getSocket()
  if (!s.connected) {
    s.connect()
  }
}

export function disconnectSocket(): void {
  if (socket?.connected) {
    socket.disconnect()
  }
}

export const SocketEvents = {
  AGENT_MOVE: 'agent:move',
  AGENT_WORK: 'agent:work',
  CHAT_MESSAGE: 'chat:message',
  CORP_UPDATE: 'corp:update',
  STREET_UPDATE: 'street:update',
}
