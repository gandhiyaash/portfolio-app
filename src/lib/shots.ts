export interface Shot {
    src: string;
    width: number;
    height: number;
    alt: string;
    caption: string;
}

const phone = { width: 720, height: 1600 };
const portal = { width: 1400, height: 875 };

/** Sipstr screens, with sample data, from the store listings. */
export const sipstr = {
    home: { ...phone, src: "/work/sipstr-customer-home.webp", alt: "Customer app home screen with categories and top picks", caption: "Browse" },
    search: { ...phone, src: "/work/sipstr-customer-search.webp", alt: "Search screen listing wine and liquor categories", caption: "Search" },
    cart: { ...phone, src: "/work/sipstr-customer-cart.webp", alt: "Shopping cart with item, tax and total", caption: "Cart" },
    ageCheck: { ...phone, src: "/work/sipstr-customer-age-check.webp", alt: "Alcohol order notice requiring customers to be 21 with valid ID", caption: "Age check" },
    queue: { width: 1400, height: 695, src: "/work/sipstr-storeops-queue.webp", alt: "Store Ops order queue beside one order's details", caption: "The live queue and full order side by side" },
    substitute: { width: 1400, height: 693, src: "/work/sipstr-storeops-substitute.webp", alt: "Store Ops substitution screen showing the new total before charging", caption: "Swap an item and see the new total before charging" },
    inventory: { width: 1400, height: 693, src: "/work/sipstr-storeops-inventory.webp", alt: "Store Ops inventory list with a stock count and price for each item", caption: "Stock and price for each item" },
} satisfies Record<string, Shot>;

/** KAPS admin portal screens. Always show SAMPLE_DATA_NOTE near them. */
export const kaps = {
    review: { ...portal, src: "/work/kaps-kyc-review.webp", alt: "KAPS driver KYC review showing approval progress from Branch Head to City Admin to State Admin", caption: "Driver KYC: one application moving through three levels" },
    dashboard: { ...portal, src: "/work/kaps-dashboard.webp", alt: "KAPS admin dashboard with order status and service panels", caption: "Dashboard: orders by status and by service" },
    queue: { ...portal, src: "/work/kaps-kyc-queue.webp", alt: "KAPS driver KYC queue with status tabs and filters", caption: "KYC queue: what each reviewer has waiting" },
    bookings: { ...portal, src: "/work/kaps-bookings.webp", alt: "KAPS bookings list with service, date and status filters", caption: "Bookings: every service in one list" },
} satisfies Record<string, Shot>;

export const SAMPLE_DATA_NOTE = "All names, numbers and figures in these screens are sample data.";
