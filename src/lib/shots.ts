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

/** The public KAPS website. */
export const kapsSite = {
    home: { ...portal, src: "/work/kaps-site-home.webp", alt: "KAPS website home page with a delivery fare form and five goods vehicles, from a two-wheeler to a 407 truck", caption: "Home page: trip details and the range of vehicles" },
    mobile: { width: 720, height: 1601, src: "/work/kaps-site-mobile.webp", alt: "KAPS website home page on a phone", caption: "On a phone" },
} satisfies Record<string, Shot>;

/** KAPS admin portal screens. Always show SAMPLE_DATA_NOTE near them. */
export const kaps = {
    review: { ...portal, src: "/work/kaps-kyc-review.webp", alt: "KAPS driver KYC review showing approval progress from Branch Head to City Admin to State Admin", caption: "Driver KYC: one application moving through three levels" },
    dashboard: { ...portal, src: "/work/kaps-dashboard.webp", alt: "KAPS admin dashboard with order status and service panels", caption: "Dashboard: orders by status and by service" },
    queue: { ...portal, src: "/work/kaps-kyc-queue.webp", alt: "KAPS driver KYC queue with status tabs and filters", caption: "KYC queue: what each reviewer has waiting" },
    bookings: { ...portal, src: "/work/kaps-bookings.webp", alt: "KAPS bookings list with service, date and status filters", caption: "Bookings: every service in one list" },
    approval1: { ...portal, src: "/work/kaps-approval-1.webp", alt: "Driver application waiting for the Branch Head's review", caption: "Level 1: Branch Head" },
    approval2: { ...portal, src: "/work/kaps-approval-2.webp", alt: "The same application approved by the Branch Head and waiting for the City Admin", caption: "Level 2: City Admin" },
    approval3: { ...portal, src: "/work/kaps-approval-3.webp", alt: "The same application waiting for the State Admin's final approval", caption: "Level 3: State Admin" },
    approval4: { ...portal, src: "/work/kaps-approval-4.webp", alt: "The same application approved at all three levels, with the driver's account active", caption: "Approved: the driver's account is active" },
    coverage: { ...portal, src: "/work/kaps-coverage.webp", alt: "City setup screen with PIN code counts, branches and booking zones for Pune", caption: "City setup: PIN codes, branches and booking zones" },
    roleRules: { ...portal, src: "/work/kaps-role-rules.webp", alt: "Access rules for the City Admin role, showing which area levels it may cover", caption: "Role rules: where a City Admin may work" },
    users: { ...portal, src: "/work/kaps-users.webp", alt: "System users list with each person's role and area", caption: "System users: a role and an area for each person" },
    blocked: { ...portal, src: "/work/kaps-blocked.webp", alt: "Blocked partners list with reason, admin and duration", caption: "Blocked partners: why, by whom and for how long" },
    audit: { ...portal, src: "/work/kaps-audit.webp", alt: "Audit log with date, method, status and endpoint filters", caption: "Audit log: who did what, and whether it worked" },
    asState: { ...portal, src: "/work/kaps-as-state.webp", alt: "Partner list as a State Admin for Maharashtra, showing 12 partners", caption: "State Admin" },
    asCity: { ...portal, src: "/work/kaps-as-city.webp", alt: "Partner list as a City Admin for Pune, showing 7 partners", caption: "City Admin" },
    asBranch: { ...portal, src: "/work/kaps-as-branch.webp", alt: "Partner list as a Branch Head for North Branch, showing 3 partners", caption: "Branch Head" },
} satisfies Record<string, Shot>;

export const SAMPLE_DATA_NOTE = "All names, numbers and figures in these screens are sample data.";
