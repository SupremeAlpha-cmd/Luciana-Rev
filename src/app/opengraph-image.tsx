import { ImageResponse } from "next/og";
import { deploymentUrl } from "@/lib/site-url";

export const alt =
  "LUCIANA-REV CHARITY FOUNDATION — Giving Hope. Changing Lives. Restoring Human Dignity.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FONT_URLS = {
  libreFranklin800:
    "https://fonts.gstatic.com/s/librefranklin/v20/jizOREVItHgc8qDIbSTKq4XkRg8T88bjFuXOnduhrsKUBw.ttf",
  sourceSerifItalic600:
    "https://fonts.gstatic.com/s/sourceserif4/v15/vEF02_tTDB4M7-auWDN0ahZJW1ge6NmXpVAHV83Bfb_US2D2QYxoUKIkn98pmFhdCw.ttf",
};

async function loadFonts() {
  try {
    const [extraBold, serifItalic] = await Promise.all([
      fetch(FONT_URLS.libreFranklin800).then((r) => r.arrayBuffer()),
      fetch(FONT_URLS.sourceSerifItalic600).then((r) => r.arrayBuffer()),
    ]);
    return [
      { name: "Libre Franklin", data: extraBold, weight: 800 as const, style: "normal" as const },
      { name: "Source Serif 4", data: serifItalic, weight: 600 as const, style: "italic" as const },
    ];
  } catch {
    return undefined;
  }
}

/**
 * 1200x630 social card in the homepage hero composition: full-bleed
 * visual with the plum scrim over it and text bottom-left — but the
 * logo takes the students' place as the hero visual, and the only
 * words are the foundation name with the motto underneath.
 */
export default async function OpenGraphImage() {
  const fonts = await loadFonts();
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#ffffff",
          color: "#ffffff",
          fontFamily: "Libre Franklin",
          overflow: "hidden",
        }}
      >
        {/* Logo as the hero visual, large on the right like the students */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${deploymentUrl}/images/logo.jpg`}
          alt=""
          width={980}
          height={980}
          style={{ position: "absolute", left: 430, top: -195, objectFit: "cover" }}
        />
        {/* Exact hero scrim: bottom fade + left-to-right plum */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage:
              "linear-gradient(0deg, rgba(26,10,46,0.62) 0%, rgba(26,10,46,0) 55%), linear-gradient(90deg, rgba(26,10,46,0.94) 0%, rgba(26,10,46,0.76) 42%, rgba(26,10,46,0.04) 74%)",
          }}
        />
        {/* Name + motto only, bottom-left like the hero headline */}
        <div
          style={{
            position: "absolute",
            left: 56,
            bottom: 44,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", fontSize: 58, fontWeight: 800, lineHeight: 1.1, letterSpacing: -0.5 }}>
            Luciana-Rev
          </div>
          <div style={{ display: "flex", fontSize: 58, fontWeight: 800, lineHeight: 1.1, letterSpacing: -0.5 }}>
            Charity Foundation
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 16,
              fontFamily: "Source Serif 4",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: 37,
              lineHeight: 1.2,
              color: "#f3c86a",
            }}
          >
            Giving Hope. Changing Lives.
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Source Serif 4",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: 37,
              lineHeight: 1.2,
              color: "#f3c86a",
            }}
          >
            Restoring Human Dignity.
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
