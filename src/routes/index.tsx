import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import ringAsset from "@/assets/ring_photo.jpg.asset.json";

// Replace with the workshop's real details.
const BRAND = "گالری طلای آریا";
const PHONE = "+989120000000";
const WHATSAPP = "989120000000";
const INSTAGRAM = "aria.gold";
const ADDRESS = "تهران، بازار بزرگ، پاساژ طلا، طبقه دوم";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${BRAND} | کارت ویزیت دیجیتال` },
      { name: "description", content: "ساخت و فروش عمده و تکی طلا — راه‌های ارتباطی" },
      { property: "og:title", content: BRAND },
      { property: "og:description", content: "ساخت و فروش عمده و تکی طلا" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

const icons = {
  whatsapp: (
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.7-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.2Z" fill="currentColor" />
  ),
  phone: (
    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" fill="currentColor" />
  ),
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" /></g>
  ),
  pin: (
    <g fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z" /><circle cx="12" cy="9" r="2.5" /></g>
  ),
};

function Icon({ name }: { name: keyof typeof icons }) {
  return <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">{icons[name]}</svg>;
}

const actions = [
  { label: "گفتگو در واتس‌اپ", sub: "پاسخ سریع", href: `https://wa.me/${WHATSAPP}`, icon: "whatsapp" as const, primary: true },
  { label: "تماس مستقیم", sub: PHONE.replace("+98", "0"), href: `tel:${PHONE}`, icon: "phone" as const },
  { label: "اینستاگرام", sub: `@${INSTAGRAM}`, href: `https://instagram.com/${INSTAGRAM}`, icon: "instagram" as const },
];

function Index() {
  const photoRef = useRef<HTMLImageElement>(null);
  const reflectionRef = useRef<HTMLDivElement>(null);
  const [photoLoaded, setPhotoLoaded] = useState(false);

  useEffect(() => {
    const photo = photoRef.current;
    const reflection = reflectionRef.current;
    if (!photo || !reflection) return;
    const positionReflection = () => {
      if (!photo.naturalWidth || !photo.naturalHeight) return;
      const rect = photo.getBoundingClientRect();
      const scale = Math.max(rect.width / photo.naturalWidth, rect.height / photo.naturalHeight);
      // The gemstone center in the original photograph, adjusted for object-cover.
      const x = rect.left + (rect.width - photo.naturalWidth * scale) * 0.5 + photo.naturalWidth * scale * 0.645;
      const y = rect.top + (rect.height - photo.naturalHeight * scale) * 0.48 + photo.naturalHeight * scale * 0.595;
      reflection.style.setProperty("--reflection-x", `${x}px`);
      reflection.style.setProperty("--reflection-y", `${y}px`);
    };
    positionReflection();
    if (photo.complete && photo.naturalWidth > 0) setPhotoLoaded(true);
    const observer = new ResizeObserver(positionReflection);
    observer.observe(photo);
    window.addEventListener("scroll", positionReflection, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", positionReflection);
    };
  }, [photoLoaded]);

  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-background font-body">
      <div ref={reflectionRef} aria-hidden="true" className={`gem-reflection pointer-events-none fixed inset-0 z-50 ${photoLoaded ? "reflection-ready" : ""}`}>
        <span className="reflection-bloom" />
        <span className="reflection-spark" />
      </div>
      <header className="gallery-hero relative isolate flex w-full flex-col items-center justify-end overflow-hidden px-5 pb-12 text-center sm:pb-14">
          <img
            ref={photoRef}
            onLoad={() => setPhotoLoaded(true)}
            src={ringAsset.url}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className={`hero-photo pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover ${photoLoaded ? "photo-ready" : ""}`}
          />
          <div aria-hidden="true" className="hero-shade pointer-events-none absolute inset-0 -z-10" />
          <div className="hero-lettering relative flex flex-col items-center">
          <div className="mb-5 flex size-20 items-center justify-center rounded-full border border-gold/60 bg-background/30 backdrop-blur-sm">
            <span className="font-display text-4xl text-gold-gradient">آ</span>
          </div>
          <p className="text-[0.7rem] text-gold/90">GOLD ATELIER</p>
          <h1 className="mt-3 font-display text-4xl text-foreground sm:text-5xl">{BRAND}</h1>
          </div>
      </header>
      <section aria-label="راه‌های ارتباطی گالری" className="mx-auto w-full max-w-md px-6 pb-10 text-center">
          <div className="mx-auto my-5 flex items-center justify-center gap-3 text-gold">
            <span className="h-px w-12 bg-linear-to-l from-gold to-transparent" />
            <span className="size-1.5 rotate-45 bg-gold" />
            <span className="h-px w-12 bg-linear-to-r from-gold to-transparent" />
          </div>
          <p className="text-sm leading-7 text-muted-foreground">کارگاه ساخت طلا و جواهر<br />فروش عمده و تکی</p>

          <nav aria-label="تماس و شبکه‌های اجتماعی" className="mt-7 flex flex-col gap-3">
            {actions.map((a) => (
              <a
                key={a.label}
                href={a.href}
                target={a.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className={`group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-sm border px-5 py-4 text-right transition-all duration-300 active:scale-[0.98] ${
                  a.primary
                    ? "border-transparent bg-gold-gradient text-primary-foreground shadow-gold"
                    : "border-gold/40 text-foreground hover:border-gold hover:bg-gold/10"
                }`}
              >
                <Icon name={a.icon} />
                <span className="min-w-0">
                  <span className="block font-medium">{a.label}</span>
                  <span dir="ltr" className={`block truncate text-right text-xs ${a.primary ? "opacity-80" : "text-muted-foreground"}`}>{a.sub}</span>
                </span>
                <span className="transition-transform group-hover:-translate-x-1">‹</span>
              </a>
            ))}
          </nav>

          <div className="mt-8 flex items-start justify-center gap-2 text-xs leading-6 text-muted-foreground">
            <span className="mt-0.5 text-gold"><Icon name="pin" /></span>
            <span>{ADDRESS}</span>
          </div>
      </section>
    </main>
  );
}
