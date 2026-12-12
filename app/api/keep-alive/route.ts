import { hasSupabase, supabase } from "@/lib/supabase";

// لازم يتنفذ فعلًا مع كل طلب، مش نسخة متخزنة من وقت الـ build
export const dynamic = "force-dynamic";

/**
 * بيناديها Vercel Cron (المواعيد في vercel.json) عشان Supabase ما يعملش pause للداتابيز.
 * محتاجة تشغيل supabase/keep-alive.sql مرة واحدة.
 * CRON_SECRET اختياري: لو متعرّف في Vercel، الـ cron بيبعته لوحده وأي طلب من غيره بيترفض.
 */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (secret && request.headers.get("authorization") !== `Bearer ${secret}`) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  if (!hasSupabase) {
    return Response.json({ ok: false, error: "supabase is not configured" }, { status: 503 });
  }

  const { data, error } = await supabase.rpc("keep_alive_ping");
  if (error || !data) {
    // بيظهر في Vercel > Logs، والـ 500 بيخلي الـ cron يتسجل إنه فشل
    console.error("keep-alive failed:", error?.message ?? "no row updated");
    return Response.json({ ok: false, error: "ping failed" }, { status: 500 });
  }
  return Response.json({ ok: true, lastPingAt: data });
}
