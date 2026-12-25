import Image from "next/image";

const shots = {
    orders: {
        tablet: { src: "/work/sipstr-storeops-queue.webp", height: 695, alt: "Sipstr Store Ops tablet app: live order queue beside the full detail of one order" },
        phone: { src: "/work/sipstr-customer-home.webp", alt: "Sipstr customer app: home screen with categories and top picks" },
    },
    substitution: {
        tablet: { src: "/work/sipstr-storeops-substitute.webp", height: 693, alt: "Sipstr Store Ops tablet app: replacing an out-of-stock item and seeing the new total" },
        phone: { src: "/work/sipstr-customer-cart.webp", alt: "Sipstr customer app: shopping cart with item, tax and total" },
    },
};

/** Sipstr's customer app in front of the Store Ops tablet app. Sample data, from the store listings. */
export const ProductShots = ({ shot, eager = false }: { shot: keyof typeof shots; eager?: boolean }) => (
    <div className="relative w-full pb-[8%] pr-[4%]">
        <Image
            src={shots[shot].tablet.src}
            alt={shots[shot].tablet.alt}
            width={1400}
            height={shots[shot].tablet.height}
            loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 600px, 90vw"
            className="w-full h-auto rounded-xl border border-white/15 shadow-2xl"
        />
        <Image
            src={shots[shot].phone.src}
            alt={shots[shot].phone.alt}
            width={720}
            height={1600}
            loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 1024px) 170px, 25vw"
            className="absolute right-0 bottom-0 w-[25%] h-auto rounded-xl lg:rounded-2xl border-2 border-[#353534] shadow-2xl"
        />
    </div>
);
