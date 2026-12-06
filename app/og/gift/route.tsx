import { ImageResponse } from "next/og";
import { readFile } from "fs/promises";
import { join } from "path";
import { interFonts } from "@/lib/ogFonts";
import { giftOccasion, giftTigerId, occasionWording } from "@/lib/giftOccasions";

export const runtime = "nodejs";

// Open Graph / Twitter card for /gift: the occasion's gift tiger beside the
// /gift headline ("Give Tigertest Premium this holiday season"). ?occasion=<id>
// picks the tiger and wording, like the page. A static segment, so it wins
// over /og/[examId]. Tiger PNGs in public/og-gift/ are 420px copies of
// public/tigers/gift/*.webp (ImageResponse cannot read webp).

// The buyer's wording for occasions whose page label speaks to the recipient.
const CARD_LABEL: Record<string, string> = { birthday: "for a birthday", graduation: "for graduation", "good-luck": "before a big test" };

export async function GET(req: Request) {
  const asked = new URL(req.url).searchParams.get("occasion");
  const occasion = giftOccasion(asked);
  const forLabel = occasion ? CARD_LABEL[occasion.id] ?? occasionWording(occasion).forLabel : "as a gift";
  const read = async (file: string) => `data:image/png;base64,${(await readFile(join(process.cwd(), "public", file))).toString("base64")}`;
  const [tiger, logo, fonts] = await Promise.all([read(`og-gift/${giftTigerId(asked)}.png`), read("tiger.png"), interFonts()]);

  const check = (text: string) => (
    <div key={text} style={{ display: "flex", alignItems: "center", fontSize: 27, color: "#374151", marginTop: 12 }}>
      <div style={{ display: "flex", color: "#ea580c", fontWeight: 800, marginRight: 12 }}>✓</div>
      {text}
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 40px 0 72px",
          background: "linear-gradient(135deg, #fff7ed 0%, #ffedd5 50%, #fecaca 100%)",
          fontFamily: fonts.length ? "Inter" : "sans-serif",
          fontWeight: 500,
          color: "#111827",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
          <div style={{ display: "flex", alignItems: "center", marginBottom: 26 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={56} height={56} alt="" style={{ width: 56, height: 56, marginRight: 12 }} />
            <div style={{ display: "flex", fontSize: 32, fontWeight: 800 }}>Tigertest</div>
            <div style={{ display: "flex", marginLeft: 16, background: "#dc2626", color: "#ffffff", borderRadius: 999, padding: "6px 16px", fontSize: 20, fontWeight: 800, letterSpacing: 1 }}>
              GIFT
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 64, fontWeight: 800, lineHeight: 1.06, letterSpacing: -1.5 }}>
            <div style={{ display: "flex" }}>
              Give&nbsp;<span style={{ color: "#ea580c" }}>Premium</span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap" }}>{forLabel}</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 18 }}>
            {check("Extra practice tests on 600+ exams")}
            {check("Full stats on every question")}
            {check("One payment. No subscription.")}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={tiger} width={440} height={440} alt="" style={{ width: 440, height: 440, marginLeft: 8 }} />
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts,
      headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" },
    }
  );
}
