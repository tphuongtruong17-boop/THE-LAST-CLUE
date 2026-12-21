import { NextResponse } from "next/server";
import { evidence } from "@/lib/case-data";

export async function GET() {
  return NextResponse.json({ evidence, note: "Bản demo. Cần xác thực người chơi và ghi nhận quyền mở thẻ trong kho dữ liệu dùng chung." });
}
