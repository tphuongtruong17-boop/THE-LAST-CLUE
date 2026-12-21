import { NextResponse } from "next/server";

const rooms = new Map<string, { createdAt: string; players: string[]; status: string }>();

function makeCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
}

export async function POST() {
  let code = makeCode();
  while (rooms.has(code)) code = makeCode();
  rooms.set(code, { createdAt: new Date().toISOString(), players: [], status: "waiting" });
  return NextResponse.json({ roomCode: code, status: "waiting" });
}

// Demo runtime only. For production multiplayer, replace in-memory storage
// with a persistent database/transactional store.
export { rooms };
