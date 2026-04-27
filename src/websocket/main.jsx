import { setNotifications, setUnreadCount } from "@/store/AuthSlice";
import { Store } from "@/store/Store";
import { useEffect } from "react";

let socket = null;
let reconnectAttempts = 0;
// let heartbeatInterval = null;
const listeners = [];

export function getSocket() {
  if (!socket || socket.readyState === WebSocket.CLOSED) {
    createSocket();
  }
  return socket;
}

export function createSocket() {
  if (socket) {
    socket.close();
  }

  const host_url = import.meta.env.VITE_BASE_URL;
  const host = host_url?.split("://")[1];
  let url;
  if (host_url?.startsWith("https://")) {
    url = `wss://${host}/ws/notifications/`;
  } else {
    url = `ws://${host}/ws/notifications/?token=${localStorage.getItem(
      "TOKEN",
    )}`;
  }

  socket = new WebSocket(url);

  socket.onopen = () => {
    reconnectAttempts = 0;
    console.log("WebSocket connected");
  };

  socket.onclose = () => {
    console.log("WebSocket closed, reconnecting...");
    scheduleReconnect();
  };

  socket.onerror = (err) => {
    console.error("WebSocket error", err);
  };

  socket.onmessage = (msg) => {
    try {
      const parsed = JSON.parse(msg.data);
      if (parsed?.event_type === "initial_notifications") {
        const data = parsed.payload;
        Store.dispatch(setNotifications(data?.notifications || []));
        Store.dispatch(setUnreadCount(data?.unread_count || 0));
        return;
      }
      listeners.forEach((cb) => cb(msg));
    } catch (error) {
      console.error("Invalid socket message", error);
    }
  };

  return socket;
}

// Reconnect with exponential backoff
function scheduleReconnect() {
  const delay = Math.min(10000, 1000 * 2 ** reconnectAttempts);
  reconnectAttempts++;
  setTimeout(() => createSocket(), delay);
}

export const disConnectSocket = () => {
  if (!socket) return;

  socket.onopen = null;
  socket.onmessage = null;
  socket.onerror = null;
  socket.onclose = null;

  socket.close();
  socket = null;
};

export function useWebSocketEvent(event_type, callback) {
  useEffect(() => {
    const handler = (msg) => {
      try {
        const data = JSON.parse(msg.data);
        if (data?.event_type === event_type) {
          callback(data?.payload);
        }
      } catch {}
    };

    listeners.push(handler);

    // Clean up on unmount
    return () => {
      const index = listeners.indexOf(handler);
      if (index !== -1) listeners.splice(index, 1);
    };
  }, [event_type, callback]);
}
