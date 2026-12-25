import Image from "next/image";

const shots = {
    review: { src: "/work/kaps-kyc-review.webp", alt: "KAPS driver KYC review showing approval progress from Branch Head to City Admin to State Admin", caption: "Driver KYC: one application moving through three levels" },
    dashboard: { src: "/work/kaps-dashboard.webp", alt: "KAPS admin dashboard with order status and service panels", caption: "Dashboard: orders by status and by service" },
    queue: { src: "/work/kaps-kyc-queue.webp", alt: "KAPS driver KYC queue with status tabs and filters", caption: "KYC queue: what each reviewer has waiting" },
    bookings: { src: "/work/kaps-bookings.webp", alt: "KAPS bookings list with service, date and status filters", caption: "Bookings: every service in one list" },
};

interface KapsShotProps {
    shot: keyof typeof shots;
    caption?: string;
}

export const KapsShot = ({ shot, caption }: KapsShotProps) => (
    <figure>
        <Image
            src={shots[shot].src}
            alt={shots[shot].alt}
            width={1400}
            height={875}
            sizes="(min-width: 1024px) 600px, 90vw"
            className="w-full h-auto rounded-xl border border-white/15"
        />
        <figcaption className="mt-3 font-body text-sm text-on-surface-variant">{caption ?? shots[shot].caption}</figcaption>
    </figure>
);

export const KapsGallery = () => (
    <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-5 gap-y-8">
            <KapsShot shot="dashboard" />
            <KapsShot shot="bookings" />
            <KapsShot shot="queue" />
            <KapsShot shot="review" />
        </div>
        <p className="mt-8 font-body text-sm text-white/80">All names, numbers and figures in these screens are sample data.</p>
    </div>
);
