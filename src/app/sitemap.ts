import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/links";

export default function sitemap(): MetadataRoute.Sitemap {
    return ["", "/experience", "/sipstr", "/kaps", "/consulting", "/about", "/contact"].map(path => ({
        url: `${SITE_URL}${path}`,
    }));
}
