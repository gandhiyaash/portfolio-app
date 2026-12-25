import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    return ["", "/experience", "/sipstr", "/kaps", "/services", "/about"].map(path => ({
        url: `https://buildwithyash.vercel.app${path}`,
    }));
}
