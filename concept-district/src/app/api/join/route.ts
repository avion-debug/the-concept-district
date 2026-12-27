import { sql } from "@/lib/db";
import { normalizeJoinInput, validateJoinInput } from "@/lib/join";

const recentByKey = new Map<string, number[]>();

function tooMany(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const stamps = (recentByKey.get(key) ?? []).filter((stamp) => now - stamp < windowMs);
  if (stamps.length >= limit) {
    recentByKey.set(key, stamps);
    return true;
  }
  stamps.push(now);
  recentByKey.set(key, stamps);
  return false;
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return Response.json({ ok: false, message: "Send the form as JSON." }, { status: 415 });
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return Response.json({ ok: false, message: "The form could not be read." }, { status: 400 });
  }

  const input = normalizeJoinInput(raw);
  if (input.website) {
    return Response.json({
      ok: true,
      message: "You're on the list. Welcome to the District.",
    });
  }

  const errors = validateJoinInput(input);
  if (Object.keys(errors).length > 0) {
    return Response.json(
      { ok: false, message: "Please check the form and try again.", errors },
      { status: 400 },
    );
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (tooMany(`ip:${ip}`, 8, 60 * 60 * 1000) || tooMany(`email:${input.email}`, 4, 60 * 60 * 1000)) {
    return Response.json(
      { ok: false, message: "Please wait a little while before sending another note." },
      { status: 429 },
    );
  }

  try {
    const recent = await sql<{ count: string | number }>(
      "select count(*)::int as count from submissions where email = $1 and created_at > now() - interval '15 minutes'",
      [input.email],
    );
    if (Number(recent[0]?.count ?? 0) >= 3) {
      return Response.json(
        { ok: false, message: "That email already sent a few notes recently. Try again later." },
        { status: 429 },
      );
    }

    await sql(
      "insert into submissions (name, email, district, topic) values ($1, $2, $3, $4)",
      [input.name, input.email, input.district, input.topic],
    );
  } catch {
    return Response.json(
      { ok: false, message: "The District could not save that just now. Please try again." },
      { status: 500 },
    );
  }

  return Response.json({
    ok: true,
    message: input.topic
      ? "Your topic is in the District. We'll keep it with the waitlist."
      : "You're on the waitlist. Welcome to the District.",
  });
}
