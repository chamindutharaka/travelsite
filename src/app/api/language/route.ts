import { NextRequest, NextResponse } from "next/server";

const ALLOWED_LANGS = new Set([
  "en",
  "de",
  "fr",
  "ru",
  "zh-CN",
  "ja",
  "es",
  "it",
  "nl",
  "si",
  "ta",
]);

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { lang?: unknown };
    const lang = typeof body.lang === "string" ? body.lang : "en";

    if (!ALLOWED_LANGS.has(lang)) {
      return NextResponse.json({ error: "Unsupported language" }, { status: 400 });
    }

    const hostHeader = request.headers.get("host") || "";
    const hostname = hostHeader.split(":")[0];
    const isLocal =
      !hostname ||
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      /^\d+\.\d+\.\d+\.\d+$/.test(hostname);

    const response = NextResponse.json({ ok: true, lang });

    if (lang === "en") {
      // Expire host-only googtrans cookie
      response.cookies.set("googtrans", "", {
        path: "/",
        maxAge: 0,
        expires: new Date(0),
      });

      // Also expire wildcard domain cookie on production domains
      if (!isLocal) {
        response.headers.append(
          "Set-Cookie",
          `googtrans=; Path=/; Domain=.${hostname}; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT`
        );
        response.headers.append(
          "Set-Cookie",
          `googtrans=; Path=/; Domain=${hostname}; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT`
        );
      }

      return response;
    }

    const value = `/en/${lang}`;
    response.cookies.set("googtrans", value, {
      path: "/",
      sameSite: "lax",
    });

    if (!isLocal) {
      response.headers.append(
        "Set-Cookie",
        `googtrans=${value}; Path=/; Domain=.${hostname}; SameSite=Lax`
      );
    }

    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
