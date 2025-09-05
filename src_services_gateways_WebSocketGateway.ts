```typescript
type WebSocketCallback = (data: any) => void;
type StatusCallback = (status: 'connected' | 'disconnected' | 'error', message?: string) => void;

class WebSocketGateway {
  private sockets: Map<string, WebSocket> = new Map();
  private callbacks: Map<string, { dataCallback: WebSocketCallback; statusCallback: StatusCallback }> = new Map();

  connect(url: string, dataCallback: WebSocketCallback, statusCallback: StatusCallback): string {
    const id = crypto.randomUUID();
    const socket = new WebSocket(url);

    socket.onopen = () => statusCallback('connected');
    socket.onmessage = (event) => dataCallback(JSON.parse(event.data));
    socket.onclose = () => statusCallback('disconnected');
    socket.onerror = (error) => statusCallback('error', error.toString());

    this.sockets.set(id, socket);
    this.callbacks.set(id, { dataCallback, statusCallback });

    return id;
  }

  disconnect(id: string): void {
    const socket = this.sockets.get(id);
    if (socket) {
      socket.close();
      this.sockets.delete(id);
      this.callbacks.delete(id);
    }
  }

  send(id: string, message: any): void {
    const socket = this.sockets.get(id);
    if (socket && socket.readyState === WebSocket.OPEN) {
      socket.send(JSON.stringify(message));
    }
  }
}

export const wsGateway = new WebSocketGateway();
```