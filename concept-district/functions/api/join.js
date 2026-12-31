const DISTRICT_IDS = new Set([
  "arena",
  "screening-room",
  "signal",
  "block",
  "daily-district",
  "global-desk",
  "across",
]);
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function normalize(raw) {
  const body = raw && typeof raw === "object" ? raw : {};
  return {
    name: typeof body.name === "string" ? body.name.trim() : "",
    email: typeof body.email === "string" ? body.email.trim().toLowerCase() : "",
    district: typeof body.district === "string" ? body.district.trim() : "",
    topic: typeof body.topic === "string" ? body.topic.trim() : "",
    website: typeof body.website === "string" ? body.website.trim() : "",
  };
}

function validate(input) {
  const errors = {};
  if (input.name.length < 2) errors.name = "Please enter your name.";
  else if (input.name.length > 80) errors.name = "Name must be 80 characters or fewer.";

  if (!input.email) errors.email = "Please enter an email address.";
  else if (input.email.length > 120 || !EMAIL_PATTERN.test(input.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!DISTRICT_IDS.has(input.district)) errors.district = "Please choose a District.";
  if (input.topic.length > 1000) errors.topic = "Topic suggestions must be 1,000 characters or fewer.";
  return errors;
}

export async function onRequestPost({ request, env }) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, message: "Send the form as JSON." }, 415);
  }

  let raw;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, message: "The form could not be read." }, 400);
  }

  const input = normalize(raw);
  if (input.website) {
    return json({ ok: true, message: "You're on the list. Welcome to the District." });
  }

  const errors = validate(input);
  if (Object.keys(errors).length > 0) {
    return json({ ok: false, message: "Please check the form and try again.", errors }, 400);
  }

  if (!env.SUBMISSIONS) {
    return json(
      { ok: false, message: "The District could not save that just now. Please try again." },
      503,
    );
  }

  const recentKey = `recent:${input.email}`;
  const recentCount = Number((await env.SUBMISSIONS.get(recentKey)) || "0");
  if (recentCount >= 3) {
    return json(
      { ok: false, message: "That email already sent a few notes recently. Try again later." },
      429,
    );
  }

  const id = `${Date.now()}-${crypto.randomUUID()}`;
  await env.SUBMISSIONS.put(
    `submission:${id}`,
    JSON.stringify({
      id,
      name: input.name,
      email: input.email,
      district: input.district,
      topic: input.topic,
      createdAt: new Date().toISOString(),
    }),
  );
  await env.SUBMISSIONS.put(recentKey, String(recentCount + 1), { expirationTtl: 900 });

  return json({
    ok: true,
    message: input.topic
      ? "Your topic is in the District. We'll keep it with the waitlist."
      : "You're on the waitlist. Welcome to the District.",
  });
}
