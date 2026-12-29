import { linkPreview } from "@/lib/linkPreview";

export const alt = "Yash Gandhi, product engineer specialising in backend systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
    return linkPreview({ title: ["Product Engineer", "specialising in", "Backend Systems"], footer: "Java · Spring Boot · PostgreSQL · React" });
}
