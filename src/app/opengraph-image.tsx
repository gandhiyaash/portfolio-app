import { ImageResponse } from "next/og";

export const alt = "Yash Gandhi, full-stack product engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#131313", color: "#fff", padding: 80, borderLeft: "16px solid #F7931A" }}>
                <div style={{ fontSize: 36, color: "#dbc2ae" }}>Yash Gandhi</div>
                <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.1 }}>
                    <span>Web and mobile products,</span>
                    <span style={{ color: "#F7931A" }}>built end to end</span>
                </div>
                <div style={{ fontSize: 32, color: "#dbc2ae" }}>React · React Native · Spring Boot</div>
            </div>
        ),
        size,
    );
}
