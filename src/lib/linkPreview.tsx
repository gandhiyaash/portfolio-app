import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const size = { width: 1200, height: 630 };

const stop = { width: 52, height: 52, borderRadius: 26, border: "11px solid #0d1b19", background: "#fff" };

interface PreviewProps {
    /** One entry per line. */
    title: string[];
    titleSize?: number;
    footer: string;
    background?: string;
    color?: string;
    line?: string;
}

/** The card shown when a page is shared. */
export async function linkPreview({ title, titleSize = 94, footer, background = "#ff5a0a", color = "#0d1b19", line = "#fff" }: PreviewProps) {
    const overpass = await readFile(join(process.cwd(), "node_modules/@fontsource/overpass/files/overpass-latin-900-normal.woff"));
    const logo = await readFile(join(process.cwd(), "src/app/icon.svg"), "base64");

    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background, color, padding: "56px 72px", fontFamily: "Overpass", position: "relative" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 40, letterSpacing: "-0.03em" }}>
                    <img src={`data:image/svg+xml;base64,${logo}`} width={72} height={72} alt="" />
                    Yash Gandhi
                </div>
                <div style={{ display: "flex", flexDirection: "column", fontSize: titleSize, lineHeight: 0.95, letterSpacing: "-0.045em" }}>
                    {title.map(text => <span key={text}>{text}</span>)}
                </div>
                <div style={{ fontSize: 34, letterSpacing: "-0.02em" }}>{footer}</div>
                <div style={{ position: "absolute", left: 830, top: 542, width: 370, height: 16, background: line }} />
                <div style={{ position: "absolute", left: 800, top: 524, ...stop }} />
                <div style={{ position: "absolute", left: 1010, top: 524, ...stop }} />
            </div>
        ),
        { ...size, fonts: [{ name: "Overpass", data: overpass, weight: 900 }] },
    );
}
