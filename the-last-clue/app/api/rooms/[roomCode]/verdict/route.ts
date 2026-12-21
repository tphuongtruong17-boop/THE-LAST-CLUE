import { NextResponse } from "next/server";

export async function POST(request: Request, { params }: { params: { roomCode: string } }) {
  const body = await request.json().catch(() => ({}));
  const suspectId = String(body.suspectId || "");
  const motive = String(body.motive || "").slice(0, 1500);
  const timeline = String(body.timeline || "").slice(0, 1000);
  if (!suspectId) return NextResponse.json({ error: "Bạn cần chọn nghi phạm." }, { status: 400 });
  // Never score or reveal the solution from client-side code.
  return NextResponse.json({ submitted: true, roomCode: params.roomCode.toUpperCase(), suspectId, motive, timeline, status: "received_demo" });
}
