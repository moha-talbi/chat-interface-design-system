// Mock socket implementation for UI testing
interface MockSocket {
  on: (event: string, handler: Function) => void;
  off: (event: string, handler: Function) => void;
  emit: (event: string, data: any) => void;
  connected: boolean;
}

let socketInstance: MockSocket | null = null;

export function connectSocket(): MockSocket {
  if (!socketInstance) {
    socketInstance = {
      on: (event: string, handler: Function) => {
        console.log(`[Mock Socket] Listening to ${event}`);
      },
      off: (event: string, handler: Function) => {
        console.log(`[Mock Socket] Stopped listening to ${event}`);
      },
      emit: (event: string, data: any) => {
        console.log(`[Mock Socket] Emitting ${event}:`, data);
      },
      connected: true,
    };
  }
  return socketInstance;
}

export function getSocket(): MockSocket {
  if (!socketInstance) {
    return connectSocket();
  }
  return socketInstance;
}

export function disconnectSocket(): void {
  if (socketInstance) {
    console.log("[Mock Socket] Disconnecting");
    socketInstance = null;
  }
}
