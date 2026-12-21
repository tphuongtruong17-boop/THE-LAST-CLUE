import { NextResponse } from "next/server";
import { caseFile, evidence, suspects, testimonies } from "@/lib/case-data";
import { airtableList } from "@/lib/airtable";

export async function GET(_: Request, { params }: { params: { caseId: string } }) {
  if (params.caseId !== "CASE001") return NextResponse.json({ error: "Không tìm thấy hồ sơ." }, { status: 404 });
  try {
    const remote = await airtableList(process.env.AIRTABLE_TABLE_EVIDENCE || "Evidence");
    if (remote?.records) {
      return NextResponse.json({ caseFile, evidence: remote.records, suspects, testimonies, source: "airtable" });
    }
  } catch {
    // Bản demo vẫn có thể chạy bằng dữ liệu mẫu.
  }
  return NextResponse.json({ caseFile, evidence, suspects, testimonies, source: "demo" });
}
