import { ImageResponse } from "next/og";
import { deploymentUrl } from "@/lib/site-url";

export const alt =
  "LUCIANA-REV CHARITY FOUNDATION — Giving Hope. Changing Lives. Restoring Human Dignity.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FONT_URLS = {
  libreFranklin400:
    "https://fonts.gstatic.com/s/librefranklin/v20/jizOREVItHgc8qDIbSTKq4XkRg8T88bjFuXOnduhLsWUBw.ttf",
  libreFranklin700:
    "https://fonts.gstatic.com/s/librefranklin/v20/jizOREVItHgc8qDIbSTKq4XkRg8T88bjFuXOnduhycKUBw.ttf",
  libreFranklin800:
    "https://fonts.gstatic.com/s/librefranklin/v20/jizOREVItHgc8qDIbSTKq4XkRg8T88bjFuXOnduhrsKUBw.ttf",
  sourceSerifItalic600:
    "https://fonts.gstatic.com/s/sourceserif4/v15/vEF02_tTDB4M7-auWDN0ahZJW1ge6NmXpVAHV83Bfb_US2D2QYxoUKIkn98pmFhdCw.ttf",
};

async function loadFonts() {
  try {
    const [regular, bold, extraBold, serifItalic] = await Promise.all([
      fetch(FONT_URLS.libreFranklin400).then((r) => r.arrayBuffer()),
      fetch(FONT_URLS.libreFranklin700).then((r) => r.arrayBuffer()),
      fetch(FONT_URLS.libreFranklin800).then((r) => r.arrayBuffer()),
      fetch(FONT_URLS.sourceSerifItalic600).then((r) => r.arrayBuffer()),
    ]);
    return [
      { name: "Libre Franklin", data: regular, weight: 400 as const, style: "normal" as const },
      { name: "Libre Franklin", data: bold, weight: 700 as const, style: "normal" as const },
      { name: "Libre Franklin", data: extraBold, weight: 800 as const, style: "normal" as const },
      { name: "Source Serif 4", data: serifItalic, weight: 600 as const, style: "italic" as const },
    ];
  } catch {
    return undefined;
  }
}

/**
 * 1200x630 social card in the homepage hero style: full-bleed real photo,
 * plum scrim (hero .scrim gradients), bottom-left Libre Franklin headline
 * with italic Source Serif gold "Hope.", exact hero tagline and sub-copy,
 * gold Donate pill. Logo lockup top-left mirrors the site header.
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
          backgroundColor: "#241038",
          color: "#ffffff",
          fontFamily: "Libre Franklin",
          overflow: "hidden",
        }}
      >
        {/* Full-bleed hero photo, children kept clear on the right */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${deploymentUrl}/images/hero-children.jpg`}
          alt=""
          width={900}
          height={630}
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            objectFit: "cover",
            objectPosition: "50% 0%",
          }}
        />
        {/* Hero scrim: left plum wash + bottom deepening */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(to top, rgba(26,10,46,0.62) 0%, rgba(26,10,46,0) 45%), linear-gradient(90deg, rgba(26,10,46,0.88) 0%, rgba(26,10,46,0.68) 42%, rgba(26,10,46,0.08) 74%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: "42px 56px 48px",
          }}
        >
          {/* Header-style logo lockup */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${deploymentUrl}/images/logo.jpg`}
              alt=""
              width={54}
              height={54}
              style={{ borderRadius: 14, objectFit: "cover" }}
            />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 27, fontWeight: 800, letterSpacing: -0.3 }}>
                Luciana-Rev
              </div>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 3.4,
                  color: "#f3c86a",
                }}
              >
                CHARITY FOUNDATION
              </div>
            </div>
          </div>

          {/* Hero copy, bottom-left like .hero-in */}
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 700 }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                fontSize: 58,
                lineHeight: 1.06,
                fontWeight: 800,
                letterSpacing: -1.4,
              }}
            >
              <span>Giving&nbsp;</span>
              <span
                style={{
                  fontFamily: "Source Serif 4",
                  fontStyle: "italic",
                  fontWeight: 600,
                  color: "#f3c86a",
                }}
              >
                Hope.
              </span>
              <span>&nbsp;Changing Lives. Restoring Human Dignity.</span>
            </div>
            <div
              style={{
                marginTop: 18,
                fontSize: 21,
                lineHeight: 1.5,
                color: "#efe8fa",
                maxWidth: 560,
              }}
            >
              At Luciana-Rev Charity Foundation, we stand with widows,
              vulnerable children, struggling families, and marginalised
              communities across Nigeria and beyond.
            </div>
            <div style={{ display: "flex", marginTop: 26 }}>
              <div
                style={{
                  display: "flex",
                  backgroundColor: "#d0992c",
                  color: "#241038",
                  borderRadius: 999,
                  padding: "13px 38px",
                  fontSize: 18,
                  fontWeight: 800,
                }}
              >
                Donate
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
