import { NextRequest, NextResponse } from "next/server";
import { writeFile, mkdir } from "fs/promises";
import path from "path";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, email, message, tariff } = body as {
      name?: string;
      phone?: string;
      email?: string;
      message?: string;
      tariff?: string;
    };
    if (!name?.trim() || !phone?.trim()) {
      return NextResponse.json({ error: "Укажите имя и телефон" }, { status: 400 });
    }
    const lead = {
      name: String(name).trim(),
      phone: String(phone).trim(),
      email: email ? String(email).trim() : undefined,
      message: message ? String(message).trim() : undefined,
      tariff: tariff ? String(tariff).trim() : undefined,
      createdAt: new Date().toISOString(),
    };
    const dir = path.join(process.cwd(), "data", "leads");
    await mkdir(dir, { recursive: true });
    const filePath = path.join(dir, `lead-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.json`);
    await writeFile(filePath, JSON.stringify(lead, null, 2), "utf-8");
    return NextResponse.json({ success: true });
  } catch (e) {
    console.error("Lead API error:", e);
    return NextResponse.json({ error: "Ошибка сохранения заявки" }, { status: 500 });
  }
}
