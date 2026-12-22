import { CONTACT_INFO } from "@/constant";
import { Instagram, Facebook, Linkedin, Youtube, Play } from "lucide-react";

// Newest first. Sanity's Social Rituals gallery can override these three posts.
const instagramPosts = [
  {
    image: "/instagram/DhGU8IcSc0D.webp",
    link: "https://www.instagram.com/shrutibhyam/reel/DhGU8IcSc0D/",
    alt: "Packing a Christmas gift box of handmade soaps",
  },
  {
    image: "/instagram/DhDpCpOEUt2.webp",
    link: "https://www.instagram.com/shrutibhyam/p/DhDpCpOEUt2/",
    alt: "A handful of Shrutibhyam soap bars",
  },
  {
    image: "/instagram/DhBOAGlSz7R.webp",
    link: "https://www.instagram.com/shrutibhyam/p/DhBOAGlSz7R/",
    alt: "Christmas tree made of soaps above a red gift box",
  },
];

const yogaPosts = [
  {
    image: "/instagram/DhOGsczuSR_.webp",
    link: "https://www.instagram.com/shrutibhyamyog/reel/DhOGsczuSR_/",
    alt: "Kneeling forward stretch on a yoga mat",
  },
  {
    image: "/instagram/DhLf7cruZVA.webp",
    link: "https://www.instagram.com/shrutibhyamyog/reel/DhLf7cruZVA/",
    alt: "Cobra pose during a home yoga practice",
  },
  {
    image: "/instagram/DhLKGl9GAmg.webp",
    link: "https://www.instagram.com/shrutibhyamyog/p/DhLKGl9GAmg/",
    alt: "Seated twist beside a sunlit window",
  },
];

type SocialContent = {
  heading?: string;
  description?: string;
  images?: { image: string; link: string; alt?: string }[];
};

export function SocialRituals({
  content,
  yoga = false,
}: {
  content?: SocialContent | null;
  yoga?: boolean;
}) {
  const socialRituals = content ?? {};
  const manualPosts = (socialRituals.images ?? []).filter(
    (post: { image: string; link: string }) =>
      post?.image &&
      /^https:\/\/(?:www\.)?instagram\.com\/(?:shrutibhyam\/)?(?:p|reel)\/[\w-]+/i.test(post.link),
  );
  const socialImages: { image: string; link: string; alt?: string }[] = yoga
    ? yogaPosts
    : manualPosts.length >= 3
      ? manualPosts.slice(0, 3)
      : instagramPosts;
  return (
    <section id="social-rituals" className="scroll-mt-28 relative py-8 md:py-10 bg-fixed bg-center bg-[#FFFAF3]/60">
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 items-center">
          <div className="space-y-6">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-sage-green block">
              Social Rituals
            </span>
            <h2 className="font-display text-3xl md:text-4xl text-primary leading-tight">
              {socialRituals.heading || "Follow Our Journey"}
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {socialRituals.description ||
                "We share daily inspiration, Ayurvedic wisdom, slow-beauty rituals, and updates from Gurugram. Join our community online."}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={yoga ? CONTACT_INFO.instagram : CONTACT_INFO.instagram2}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-card flex items-center justify-center gap-2 bg-transparent border border-primary text-primary text-xs font-semibold uppercase tracking-[0.12em] px-4 py-3 hover:bg-soft-beige hover:text-primary shrink-0"
              >
                <Instagram size={16} /> Instagram
              </a>
              <a
                href={CONTACT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-card flex items-center justify-center gap-2 bg-transparent border border-primary text-primary text-xs font-semibold uppercase tracking-[0.12em] px-4 py-3 hover:bg-soft-beige hover:text-primary shrink-0"
              >
                <Facebook size={16} /> Facebook
              </a>
              <a
                href={CONTACT_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-card flex items-center justify-center gap-2 bg-transparent border border-primary text-primary text-xs font-semibold uppercase tracking-[0.12em] px-4 py-3 hover:bg-soft-beige hover:text-primary shrink-0"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a
                href={CONTACT_INFO.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="interactive-card flex items-center justify-center gap-2 bg-transparent border border-primary text-primary text-xs font-semibold uppercase tracking-[0.12em] px-4 py-3 hover:bg-soft-beige hover:text-primary shrink-0"
              >
                <Youtube size={16} /> YouTube
              </a>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            {socialImages.map(({ image, link, alt }, i) => (
              <a
                key={link}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open on Instagram — ${alt || "Shrutibhyam post " + (i + 1)}`}
                className="group relative isolate block aspect-[9/16] overflow-hidden rounded-xl bg-soft-beige focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <img
                  src={image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full scale-125 object-cover blur-xl brightness-75"
                />
                <img
                  src={image}
                  alt={alt || ""}
                  loading="lazy"
                  className="relative h-full w-full object-contain transition-transform motion-safe:group-hover:scale-[1.015]"
                />
                <span className="absolute right-2 top-2 rounded-full bg-black/45 p-1.5 text-white sm:right-3 sm:top-3">
                  {link.includes("/reel/") ? (
                    <Play size={15} fill="currentColor" />
                  ) : (
                    <Instagram size={15} />
                  )}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
