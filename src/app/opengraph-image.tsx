import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Yash Gandhi, product engineer specialising in backend systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const stop = { width: 52, height: 52, borderRadius: 26, border: "11px solid #0d1b19", background: "#fff" };

export default async function Image() {
    const overpass = await readFile(join(process.cwd(), "node_modules/@fontsource/overpass/files/overpass-latin-900-normal.woff"));
    const logo = await readFile(join(process.cwd(), "src/app/icon.svg"), "base64");

    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#ff5a0a", color: "#0d1b19", padding: "56px 72px", fontFamily: "Overpass", position: "relative" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, letterSpacing: "-0.03em" }}>
                    <img src={`data:image/svg+xml;base64,${logo}`} width={72} height={72} alt="" />
                    Yash Gandhi
                </div>
                <div style={{ display: "flex", flexDirection: "column", fontSize: 94, lineHeight: 0.95, letterSpacing: "-0.045em" }}>
                    <span>Product Engineer</span>
                    <span>specialising in</span>
                    <span>Backend Systems</span>
                </div>
                <div style={{ fontSize: 34, letterSpacing: "-0.02em" }}>Java · Spring Boot · PostgreSQL · React</div>
                <div style={{ position: "absolute", left: 830, top: 542, width: 370, height: 16, background: "#fff" }} />
                <div style={{ position: "absolute", left: 800, top: 524, ...stop }} />
                <div style={{ position: "absolute", left: 1010, top: 524, ...stop }} />
            </div>
        ),
        { ...size, fonts: [{ name: "Overpass", data: overpass, weight: 900 }] },
    );
}
