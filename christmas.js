// Shared by the generator (index.html) and the page a QR code opens (present.html).
const LOCKED_MESSAGE = "No peeking early!";

// The names travel inside the link itself, after the "#". Browsers never send
// that part to the web host, so no server ever sees who the present is for.
function encodePresent({ to, from, year }) {
  const bytes = new TextEncoder().encode(JSON.stringify([to, from, year]));
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodePresent(code) {
  try {
    const binary = atob(code.replace(/-/g, "+").replace(/_/g, "/"));
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const [to, from, year] = JSON.parse(new TextDecoder().decode(bytes));
    if (typeof to !== "string" || typeof from !== "string" || !Number.isInteger(year)) return null;
    return { to, from, year };
  } catch {
    return null;
  }
}

// Unlocks at midnight on December 25, in the time zone of the phone scanning it.
function isUnlocked(year, now = new Date()) {
  return now >= new Date(year, 11, 25);
}

// Through Christmas Day, new tags are for this year. After that, next year.
function upcomingChristmasYear(now = new Date()) {
  const year = now.getFullYear();
  return now < new Date(year, 11, 26) ? year : year + 1;
}
