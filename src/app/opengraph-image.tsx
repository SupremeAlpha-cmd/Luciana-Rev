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
 * 1200x630 social card: the full logo picture blended full-frame
 * (its white ground melts into the card), foundation name and full
 * motto underneath on the plum band. Nothing else.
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
          backgroundImage:
            "linear-gradient(180deg, #ffffff 0%, #fdfaf4 58%, #f7f0e2 100%)",
          color: "#ffffff",
          fontFamily: "Libre Franklin",
          overflow: "hidden",
        }}
      >
        {/* Full logo picture, centred and blended into the ground */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${deploymentUrl}/images/logo.jpg`}
          alt=""
          width={600}
          height={600}
          style={{
            position: "absolute",
            left: 300,
            top: -92,
            objectFit: "contain",
          }}
        />
        {/* Plum band underneath, soft-blended top edge + gold hairline */}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 232,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-end",
            paddingBottom: 40,
            backgroundImage:
              "linear-gradient(180deg, rgba(36,16,56,0) 0%, rgba(36,16,56,0.92) 30%, #241038 42%, #2e1549 100%)",
          }}
        >
          <div
            style={{
              display: "flex",
              width: "100%",
              height: 3,
              backgroundColor: "#d0992c",
              marginBottom: 30,
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 44,
              fontWeight: 800,
              letterSpacing: 0.2,
              lineHeight: 1.1,
            }}
          >
            LUCIANA-REV CHARITY FOUNDATION
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 14,
              fontFamily: "Source Serif 4",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: 34,
              lineHeight: 1.2,
              color: "#f3c86a",
            }}
          >
            Giving Hope. Changing Lives. Restoring Human Dignity.
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
