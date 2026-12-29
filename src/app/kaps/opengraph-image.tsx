import { linkPreview } from "@/lib/linkPreview";

export const alt = "KAPS case study by Yash Gandhi: approvals, access control and an operations portal";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
    return linkPreview({
        title: ["KAPS"],
        titleSize: 220,
        footer: "Approval engine · Access by area",
        background: "#00453d",
        color: "#f3faf7",
        line: "#ffc22e",
    });
}
