import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import heroAsset from "@/assets/ohanian-hero.jpg.asset.json";
import logoAsset from "@/assets/ohanian-logo-gold.png.asset.json";
import { BRAND, CONTACT } from "@/lib/contact-details";
import { Button } from "@/components/ui/button";
import { Mail, Youtube, Linkedin, PhoneCall } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${BRAND} | کارت ویزیت دیجیتال` },
      { name: "description", content: "ساخت و فروش عمده و تکی طلا — راه‌های ارتباطی" },
      { property: "og:title", content: BRAND },
      { property: "og:description", content: "ساخت و فروش عمده و تکی طلا" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: `https://golden-touch-contact-card.lovable.app${heroAsset.url}` },
      { name: "twitter:image", content: `https://golden-touch-contact-card.lovable.app${heroAsset.url}` },
      { property: "og:url", content: "https://golden-touch-contact-card.lovable.app/" },
    ],
    links: [{ rel: "canonical", href: "https://golden-touch-contact-card.lovable.app/" }],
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
  pinterest: (
    <path fill="currentColor" d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-1.8.2-2.7l1.3-5.5s-.3-.6-.3-1.4c0-1.3.8-2.3 1.8-2.3.8 0 1.2.6 1.2 1.4 0 .9-.6 2.3-.9 3.6-.3 1.1.5 2 1.6 2 1.9 0 3.3-2 3.3-4.8 0-2.5-1.8-4.2-4.3-4.2-3 0-4.8 2.2-4.8 4.5 0 .9.3 1.9.8 2.4l.2.5-.3 1.1c0 .2-.2.3-.5.2-1.3-.6-2.1-2.4-2.1-4.3 0-3.5 2.5-6.7 7.2-6.7 3.8 0 6.8 2.7 6.8 6.3 0 3.8-2.4 6.9-5.7 6.9-1.1 0-2.1-.6-2.5-1.3l-.7 2.6c-.3 1-.9 2-1.3 2.8A10 10 0 1 0 12 2Z" />
  ),
};

type IconName = keyof typeof icons | "email" | "youtube" | "linkedin" | "landline";

function Icon({ name }: { name: IconName }) {
  if (name === "email") return <Mail className="size-5 shrink-0" aria-hidden="true" />;
  if (name === "youtube") return <Youtube className="size-5 shrink-0" aria-hidden="true" />;
  if (name === "linkedin") return <Linkedin className="size-5 shrink-0" aria-hidden="true" />;
  if (name === "landline") return <PhoneCall className="size-5 shrink-0" aria-hidden="true" />;
  return <svg viewBox="0 0 24 24" className="size-5 shrink-0" aria-hidden="true">{icons[name]}</svg>;
}

const actions: { label: string; sub: string; href: string; icon: IconName; primary?: boolean }[] = [
  { label: "گفتگو در واتس‌اپ", sub: "پاسخ سریع", href: CONTACT.whatsapp, icon: "whatsapp", primary: true },
  { label: "تماس همراه", sub: CONTACT.mobile, href: `tel:${CONTACT.mobile}`, icon: "phone" },
  { label: "تماس ثابت", sub: CONTACT.landline, href: `tel:${CONTACT.landline}`, icon: "landline" },
  { label: "ایمیل", sub: CONTACT.email, href: `mailto:${CONTACT.email}`, icon: "email" },
  { label: "اینستاگرام کارگاه", sub: "@ohaniangoldfactory", href: CONTACT.workshopInstagram, icon: "instagram" },
  { label: "اینستاگرام گالری", sub: "@ohaniangold", href: CONTACT.galleryInstagram, icon: "instagram" },
  { label: "پینترست", sub: "Pinterest", href: CONTACT.pinterest, icon: "pinterest" },
  { label: "یوتیوب", sub: "@ohaniangold", href: CONTACT.youtube, icon: "youtube" },
  { label: "لینکدین", sub: "LinkedIn", href: CONTACT.linkedin, icon: "linkedin" },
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
      // The glowing ring center in the new photograph, adjusted for object-cover.
      const x = rect.left + (rect.width - photo.naturalWidth * scale) * 0.5 + photo.naturalWidth * scale * 0.53;
      const y = rect.top + (rect.height - photo.naturalHeight * scale) * 0.48 + photo.naturalHeight * scale * 0.41;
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
            src={heroAsset.url}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            className={`hero-photo pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover ${photoLoaded ? "photo-ready" : ""}`}
          />
          <div aria-hidden="true" className="hero-shade pointer-events-none absolute inset-0 -z-10" />
          <div className="hero-lettering relative flex flex-col items-center">
           <img src={logoAsset.url} alt="لوگوی اوحانیان" width={500} height={224} className="mb-5 h-auto w-48 max-w-full object-contain sm:w-56" />
           <h1 className="mt-3 font-display text-3xl text-foreground sm:text-5xl">{BRAND}</h1>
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
              <Button asChild variant="ghost" key={a.label}
                className={`group grid h-auto w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 whitespace-normal rounded-sm border px-5 py-4 text-right text-base transition-all duration-300 active:scale-[0.98] [&_svg]:size-5 ${
                  a.primary
                    ? "border-transparent bg-gold-gradient text-primary-foreground shadow-gold hover:text-primary-foreground"
                    : "border-gold/40 text-foreground hover:border-gold hover:bg-gold/10 hover:text-foreground"
                }`}
              ><a
                href={a.href}
                target={a.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
              >
                <Icon name={a.icon} />
                <span className="min-w-0">
                  <span className="block font-medium">{a.label}</span>
                  <span dir="ltr" className={`block truncate text-right text-xs ${a.primary ? "opacity-80" : "text-muted-foreground"}`}>{a.sub}</span>
                </span>
                <span className="transition-transform group-hover:-translate-x-1">‹</span>
              </a></Button>
            ))}
          </nav>

      </section>
    </main>
  );
}
