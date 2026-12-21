import { NextResponse } from "next/server";

export async function POST(request: Request, { params }: { params: { roomCode: string } }) {
  const body = await request.json().catch(() => ({}));
  const name = String(body.name || "").trim().slice(0, 28);
  if (!name) return NextResponse.json({ error: "Vui lòng nhập tên điều tra viên." }, { status: 400 });
  // Placeholder: room membership will be persisted after database setup.
  return NextResponse.json({ roomCode: params.roomCode.toUpperCase(), playerName: name, joined: true, note: "Bản demo giao diện; cần kho dữ liệu bền vững để đồng bộ nhiều thiết bị." });
}
