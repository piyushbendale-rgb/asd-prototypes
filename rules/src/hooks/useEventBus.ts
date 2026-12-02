import { useEffect } from 'react';

// Singleton EventBus using EventTarget
class EventBus extends EventTarget {
  emit<T>(name: string, detail?: T) {
    this.dispatchEvent(new CustomEvent<T>(name, { detail }));
  }
  on<T>(name: string, callback: (_e: CustomEvent<T>) => void) {
    this.addEventListener(name, callback as EventListener);
  }
  off<T>(name: string, callback: (_e: CustomEvent<T>) => void) {
    this.removeEventListener(name, callback as EventListener);
  }
}

// Global singleton instance
export const eventBus = new EventBus();

// Utility to send message
export const emitEvent = <T>(name: string, data?: T) => {
  eventBus.emit<T>(name, data);
};

// React hook for subscribing
export const useEventBus = <T>(
  names: string[],
  onMessage: (_name: string, _data?: T) => void
) => {
  useEffect(() => {
    const handlers: Record<string, (_e: CustomEvent<T>) => void> = {};

    for (const name of names) {
      const handler = (e: CustomEvent<T>) => onMessage(name, e.detail);
      handlers[name] = handler;
      eventBus.on(name, handler);
    }

    return () => {
      for (const name of names) {
        eventBus.off(name, handlers[name]);
      }
    };
  }, [names, onMessage]);
};
