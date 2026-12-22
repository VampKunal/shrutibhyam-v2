import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";

const photos = [
  [23, "Warrior pose in the morning light"],
  [3, "Standing side bend by the garden"],
  [22, "Seated twist beside the studio window"],
  [2, "Wheel pose on a blue mat"],
  [21, "Side plank with one arm raised"],
  [8, "Extended side angle facing the garden"],
  [4, "Downward dog with a reflection on patience"],
  [10, "Tucked inversion on the mat"],
  [13, "Twisting lunge with an upward reach"],
  [16, "Seated stretch with one knee bent"],
  [26, "Low lunge in the sunlit studio"],
  [5, "Standing stretch with a reflection on stillness"],
  [24, "Balancing in a twisted plank"],
  [11, "Downward dog beside the garden"],
  [28, "Boat pose with both arms reaching forward"],
  [17, "Reverse warrior in front of the studio windows"],
  [6, "Twisting lunge with a reminder to breathe"],
  [25, "Side plank with a bent knee"],
  [7, "Side stretch with a reflection on breath"],
  [9, "Inversion with a reflection on daily practice"],
  [19, "Warrior pose framed by curtains"],
  [14, "Seated twist at Shrutibhyam"],
  [18, "Rise, Breathe, Shine yoga class poster"],
  [20, "Flow With Me yoga poster"],
  [12, "Wide-legged forward fold"],
  [27, "Group portrait after a sound healing session"],
  [1, "Sound Healing in Nature event poster"],
  [29, "Participants seated around singing bowls"],
  [15, "Sound healing session poster with brass bowls"],
  [30, "View across the sound healing circle"],
].map(([id, alt]) => ({
  src: `/yoga/studio-${String(id).padStart(2, "0")}.webp`,
  alt: String(alt),
}));

const pageSize = 5;
const control =
  "grid size-11 place-items-center rounded-full border border-current/35 transition-colors hover:bg-primary hover:text-white cursor-pointer";

function Navigation({
  index,
  count,
  move,
  label,
}: {
  index: number;
  count: number;
  move: (step: number) => void;
  label: string;
}) {
  return (
    <div className="flex items-center justify-center gap-4">
      <button
        type="button"
        className={control}
        aria-label={`Previous ${label}`}
        onClick={() => move(-1)}
      >
        <ArrowLeft size={18} />
      </button>
      <span aria-live="polite" className="text-xs tabular-nums tracking-[0.18em]">
        {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
      </span>
      <button
        type="button"
        className={control}
        aria-label={`Next ${label}`}
        onClick={() => move(1)}
      >
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

export function YogaGallery({ additionalImages }: { additionalImages?: string[] | null }) {
  const images = [
    ...photos,
    ...(additionalImages ?? [])
      .filter(Boolean)
      .map((src, i) => ({ src, alt: `Yoga studio photo ${i + 1}` })),
  ];
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const pages = Math.ceil(images.length / pageSize);
  const start = page * pageSize;
  const visible = images.slice(start, start + pageSize);
  const movePhoto = (step: number) =>
    setSelected((i) => (i + step + images.length) % images.length);
  const spread = visible.length === pageSize;

  return (
    <section aria-labelledby="yoga-gallery" className="bg-cream-bg py-12 md:py-16 text-primary">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-sage-green">
              Studio gallery
            </p>
            <h2 id="yoga-gallery" className="font-display text-4xl md:text-5xl">
              Moments <em>on the Mat</em>
            </h2>
          </div>
          <Navigation
            index={page}
            count={pages}
            move={(step) => setPage((p) => (p + step + pages) % pages)}
            label="gallery page"
          />
        </div>
        <div
          className={`grid grid-cols-2 gap-3 md:gap-5 ${spread ? "md:grid-cols-[1fr_1.65fr_1fr] md:grid-rows-2" : "md:grid-cols-4"}`}
        >
          {visible.map(({ src, alt }, i) => {
            const feature = spread && i === 0;
            return (
              <button
                key={src}
                type="button"
                aria-label={`Enlarge ${alt}`}
                onClick={() => {
                  setSelected(start + i);
                  dialog.current?.showModal();
                }}
                className={`group relative isolate overflow-hidden bg-soft-beige cursor-zoom-in ${feature ? "col-span-2 aspect-[4/5] rounded-t-full rounded-b-lg md:col-span-1 md:col-start-2 md:row-start-1 md:row-span-2" : "aspect-[4/5] rounded-lg " + (spread ? "md:aspect-auto" : "")}`}
              >
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 rounded-full bg-black/45 p-2 text-white md:opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Maximize2 size={16} />
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label="Yoga photo viewer"
        className="fixed inset-0 m-auto bg-transparent text-white backdrop:bg-black/90 open:flex open:flex-col open:items-center gap-3"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") movePhoto(-1);
          if (e.key === "ArrowRight") movePhoto(1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className={control + " self-end"}
          type="button"
          aria-label="Close photo"
          onClick={() => dialog.current?.close()}
        >
          <X size={20} />
        </button>
        <img
          src={images[selected].src}
          alt={images[selected].alt}
          className="h-[calc(100dvh-10rem)] w-[90vw] object-contain"
        />
        <Navigation index={selected} count={images.length} move={movePhoto} label="photo" />
      </dialog>
    </section>
  );
}
