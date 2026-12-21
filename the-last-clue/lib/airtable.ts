const API = "https://api.airtable.com/v0";

function config() {
  const token = process.env.AIRTABLE_TOKEN;
  const baseId = process.env.AIRTABLE_BASE_ID;
  if (!token || !baseId) return null;
  return { token, baseId };
}

export async function airtableList(table: string) {
  const cfg = config();
  if (!cfg) return null;
  const url = `${API}/${cfg.baseId}/${encodeURIComponent(table)}`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${cfg.token}` },
    next: { revalidate: 30 }
  });
  if (!res.ok) throw new Error(`Airtable request failed: ${res.status}`);
  return res.json();
}

export async function airtableCreate(table: string, fields: Record<string, unknown>) {
  const cfg = config();
  if (!cfg) return null;
  const res = await fetch(`${API}/${cfg.baseId}/${encodeURIComponent(table)}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ records: [{ fields }] })
  });
  if (!res.ok) throw new Error(`Airtable create failed: ${res.status}`);
  return res.json();
}
