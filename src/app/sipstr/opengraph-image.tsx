import { linkPreview } from "@/lib/linkPreview";

export const alt = "Sipstr case study by Yash Gandhi: customer, store and driver apps for alcohol delivery";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
    return linkPreview({ title: ["Sipstr"], titleSize: 220, footer: "Customer, store and driver apps" });
}
