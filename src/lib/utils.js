import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

// .catch((err) => {
//         const backendErrors = err?.response?.data?.errors;
//         if (backendErrors && typeof backendErrors === "object") {
//           setError((prev) => ({
//             ...prev,
//             ...normalizeBackendErrors(backendErrors),
//           }));
//         }
//         toast.error(err?.response?.data?.message || err?.response?.data?.error);
//       })

export const normalizeBackendErrors = (errors = {}) =>
  Object.fromEntries(
    Object.entries(errors).map(([key, value]) => [
      key,
      Array.isArray(value) ? value[0] : value,
    ]),
  );

export function sleep(ms = 1000) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const getInitials = (name) => {
  if (!name || typeof name !== "string") {
    return "";
  }

  const names = name.trim().split(" ");
  let initials = names[0].substring(0, 1).toUpperCase();

  if (names.length > 1) {
    initials += names[names.length - 1].substring(0, 1).toUpperCase();
  }
  return initials;
};

export function formatLastSeen(lastSeenString) {
  if (!lastSeenString) return "";
  const lastSeen = new Date(lastSeenString?.replace(" ", "T")) || 0;
  const now = new Date();
  const diffMs = now - lastSeen;

  if (diffMs < 0) return "Just now"; // future protection

  const sec = Math.floor(diffMs / 1000);
  const min = Math.floor(sec / 60);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);

  //If older than 24 hours → return formatted date
  if (day >= 1) {
    const formattedDate = lastSeen.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });

    const formattedTime = lastSeen.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true, // remove this if you want 24-hour format
    });

    const yearTwoDigits = lastSeen.getFullYear().toString().slice(-2);

    return `${formattedDate}, ${yearTwoDigits} • ${formattedTime}`;
  }

  //Seconds
  if (sec < 60) {
    return `${sec}s ago`;
  }

  //Minutes + Seconds
  if (min < 60) {
    const rem = sec % 60; // remaining seconds
    return rem > 0 ? `${min}m ${rem}s ago` : `${min}m ago`;
  }

  //Hours + Minutes
  if (hr < 24) {
    const rem = min % 60; // remaining minutes
    return rem > 0 ? `${hr}h ${rem}m ago` : `${hr}h ago`;
  }

  return "Just now";
}
