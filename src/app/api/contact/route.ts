import { createHash } from "node:crypto";

const windowSeconds = 600;
const maxAttempts = 3;
const buckets = new Map<string, { count: number; until: number }>();

async function withinLimit(request: Request) {
  // Only trust the client address when supplied by our deployment platform.
  const address = process.env.VERCEL
    ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0]
    : process.env.NETLIFY
      ? request.headers.get("x-nf-client-connection-ip")
      : null;
  const key =
    "portfolio:contact:" +
    createHash("sha256")
      .update(address || "local")
      .digest("hex");
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url || token) {
    if (!url || !token)
      throw new Error("Incomplete rate limiter configuration");
    const script =
      "local n=redis.call('INCR',KEYS[1]); if n==1 then redis.call('EXPIRE',KEYS[1],ARGV[1]) end; return n";
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["EVAL", script, 1, key, windowSeconds]),
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error("Rate limiter unavailable");
    const data = await res.json();
    if (typeof data.result !== "number")
      throw new Error("Invalid rate limiter response");
    return data.result <= maxAttempts;
  }

  const now = Date.now();
  for (const [id, bucket] of buckets)
    if (bucket.until <= now) buckets.delete(id);
  const bucket = buckets.get(key) ?? {
    count: 0,
    until: now + windowSeconds * 1000,
  };
  bucket.count++;
  buckets.set(key, bucket);
  return bucket.count <= maxAttempts;
}

export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }
  if (!data || typeof data !== "object")
    return new Response(null, { status: 400 });
  if (data.website) return new Response(null, { status: 400 });
  const fields = ["name", "email", "subject", "message"] as const;
  if (fields.some((field) => typeof data[field] !== "string"))
    return new Response(null, { status: 400 });
  const [name, email, subject, message] = fields.map((field) =>
    (data[field] as string).trim(),
  );
  if (
    /[\r\n]/.test(name + subject) ||
    name.length < 2 ||
    name.length > 100 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    subject.length > 200 ||
    message.length < 5 ||
    message.length > 5000
  )
    return new Response(null, { status: 400 });

  try {
    if (!(await withinLimit(request)))
      return new Response(null, {
        status: 429,
        headers: { "Retry-After": String(windowSeconds) },
      });
    const service =
      process.env.EMAILJS_SERVICE_ID ||
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const template =
      process.env.EMAILJS_TEMPLATE_ID ||
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey =
      process.env.EMAILJS_PUBLIC_KEY ||
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
    if (!service || !template || !publicKey)
      return new Response(null, { status: 503 });
    const response = await fetch(
      "https://api.emailjs.com/api/v1.0/email/send",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: service,
          template_id: template,
          user_id: publicKey,
          accessToken: process.env.EMAILJS_PRIVATE_KEY,
          template_params: {
            name,
            from_name: name,
            user_name: name,
            email,
            user_email: email,
            reply_to: email,
            from_email: email,
            subject: subject || "Portfolio inquiry",
            message,
          },
        }),
        signal: AbortSignal.timeout(10000),
      },
    );
    return new Response(null, { status: response.ok ? 204 : 502 });
  } catch {
    return new Response(null, { status: 503 });
  }
}
