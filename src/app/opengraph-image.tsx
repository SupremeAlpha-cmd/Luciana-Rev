import { ImageResponse } from "next/og";
import { deploymentUrl } from "@/lib/site-url";

export const alt =
  "LUCIANA-REV CHARITY FOUNDATION — Giving Hope. Changing Lives.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * 1200x630 social card: real foundation imagery (children in school
 * uniform) + logo + real typeset text. No AI-generated lettering.
 */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#1d0b3d",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        {/* Left: copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            width: 720,
            padding: "56px 20px 56px 64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${deploymentUrl}/images/logo.jpg`}
              alt=""
              width={76}
              height={76}
              style={{ borderRadius: 16, objectFit: "cover" }}
            />
            <div
              style={{
                fontSize: 25,
                letterSpacing: 3,
                color: "#e7c46a",
                fontWeight: 700,
              }}
            >
              LUCIANA-REV
            </div>
          </div>
          <div
            style={{
              marginTop: 34,
              fontSize: 62,
              lineHeight: 1.08,
              fontWeight: 800,
            }}
          >
            Giving Hope.
          </div>
          <div
            style={{
              fontSize: 62,
              lineHeight: 1.08,
              fontWeight: 800,
              color: "#e7c46a",
            }}
          >
            Changing Lives.
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 27,
              lineHeight: 1.35,
              color: "#e9e2f7",
              maxWidth: 600,
            }}
          >
            Supporting widows, vulnerable children, women and families in
            Nigeria through relief, education and empowerment.
          </div>
          <div
            style={{
              marginTop: 34,
              fontSize: 21,
              letterSpacing: 2,
              color: "#b9a8d9",
            }}
          >
            REGISTERED CHARITY · CAC 8075036 · NIGERIA
          </div>
        </div>
        {/* Right: real foundation photo */}
        <div style={{ display: "flex", width: 480, height: 630 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${deploymentUrl}/images/hero-children.jpg`}
            alt=""
            width={480}
            height={630}
            style={{ objectFit: "cover", objectPosition: "top" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
