import { useEffect } from 'react';

// Channel cache to ensure singleton per name
const channelCache: Record<string, BroadcastChannel> = {};

// Send data to a channel
export const broadcastMessage = <T>(name: string, data?: T) => {
  if (typeof window === 'undefined' || !window.BroadcastChannel) return;

  (channelCache[name] ??= new BroadcastChannel(name)).postMessage(data);
};

// React hook for receiving messages
export const useBroadcastChannel = <T>(
  names: string[],
  onMessage: (_name: string, _data?: T) => void
) => {
  useEffect(() => {
    if (typeof window === 'undefined' || !window.BroadcastChannel) return;

    const channels: BroadcastChannel[] = [];

    for (const name of names) {
      const channel = (channelCache[name] ??= new BroadcastChannel(name));
      const handler = (event: MessageEvent<T>) => onMessage(name, event.data);

      channel.addEventListener('message', handler);
      channels.push(channel);

      // Save the handler for removal during cleanup
      (channel as any)._handler = handler;
    }

    return () => {
      for (const name of names) {
        const channel = channelCache[name];
        if (channel) {
          const handler = (channel as any)._handler;
          channel.removeEventListener('message', handler);
          channel.close();
          delete channelCache[name];
        }
      }
    };
  }, [names, onMessage]);
};
