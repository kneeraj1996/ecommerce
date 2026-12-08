class EventManager {
  constructor() {
    this.listeners = [];
  }

  // Subscribe a listener
  subscribe(callback) {
    this.listeners.push(callback);
  }

  // Remove a listener
  unsubscribe(callback) {
    this.listeners = this.listeners.filter(
      (listener) => listener !== callback
    );
  }

  // Notify all listeners
  notify(message) {
    this.listeners.forEach((listener) => listener(message));
  }
}

// Create an object
export const eventManager = new EventManager();

// Create listener functions
