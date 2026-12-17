import { Calendar, MapPin } from "lucide-react";
import { CONTACT_INFO } from "@/constant";

export const petFarmStart = "2026-12-20T10:30:00+05:30";
const message =
  "Hi Shrutibhyam, I'd like to reserve a spot for Yoga + Sound Healing at Fur and Feathers on 20 December 2026. Could you confirm the price per person, duration and whether mats are provided?";
const bookingUrl = `https://wa.me/91${CONTACT_INFO.whatsapp}?text=${encodeURIComponent(message)}`;

export function PetFarmEvent({ bookingOpen }: { bookingOpen: boolean }) {
  const poster = (
    <img
      src="/pet-farm-yoga-sound-healing.webp"
      alt="Yoga and singing bowls on the lawn at Fur and Feathers Petting Farm"
      width={1674}
      height={940}
      className="w-full rounded-lg"
    />
  );

  return (
    <article className="rounded-xl border border-soft-beige bg-surface p-5 md:p-8 mb-14 text-sm leading-relaxed text-on-surface-variant">
      <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-9">
        {bookingOpen ? (
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book the pet farm session on WhatsApp"
          >
            {poster}
          </a>
        ) : (
          poster
        )}
        <div className="space-y-3">
          <p className="text-xs font-semibold tracking-widest uppercase text-primary">
            Fur and Feathers × Shrutibhyam
          </p>
          <h2 className="font-display text-3xl md:text-4xl text-primary">
            Yoga + Sound Healing at the Pet Farm
          </h2>
          <p>
            Spend a slow, peaceful Sunday morning with gentle yoga and the soft sound of singing
            bowls on the open lawn of a pet farm in Gurugram.
          </p>
          <time
            dateTime={petFarmStart}
            className="flex items-center gap-2 font-semibold text-primary"
          >
            <Calendar size={16} className="shrink-0" /> Sunday, 20 December 2026 · 10:30 AM IST
          </time>
          <p className="flex items-start gap-2">
            <MapPin size={16} className="mt-1 shrink-0" /> Fur and Feathers, Leopard Trail Road, Sec
            76, Gurugram
          </p>
          {bookingOpen ? (
            <>
              <p>
                Spots are limited. Ask us on WhatsApp about the duration, price per person and
                availability of yoga mats.
              </p>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded bg-primary px-5 py-3 text-center font-semibold text-primary-foreground hover:bg-surface-tint"
              >
                Book on WhatsApp · +91 88843 99876
              </a>
            </>
          ) : (
            <p className="font-semibold">Bookings closed</p>
          )}
        </div>
      </div>
      <div className="mt-7 grid gap-7 border-t border-soft-beige pt-6 md:grid-cols-2 md:gap-10">
        <div className="space-y-3">
          <h3 className="font-display text-2xl text-primary">What to expect</h3>
          <p>
            <strong>Gentle yoga.</strong> Ease into simple stretches and mindful breathing. Move at
            your own pace and rest whenever you need to.
          </p>
          <p>
            <strong>Sound healing.</strong> Lie back, close your eyes and listen to singing bowls
            and a bamboo rainstick. There’s nothing to do and nothing to get right.
          </p>
          <p>
            <strong>A setting that cares.</strong> The farm is home to birds, rabbits and other
            gentle animals. We keep the sound soft and the animals at a comfortable distance so the
            morning is peaceful for them too.
          </p>
          <h3 className="font-display text-2xl text-primary">Who can join</h3>
          <p>Beginners are welcome. No experience of yoga or sound healing is needed.</p>
          <h3 className="font-display text-2xl text-primary">Your guide</h3>
          <p>
            Shruti Gaur, founder of Shrutibhyam, is a Ministry of AYUSH certified yoga instructor
            and certified sound healer.
          </p>
        </div>
        <div className="space-y-3">
          <h3 className="font-display text-2xl text-primary">What to bring</h3>
          <p>
            Wear comfortable, loose clothing and bring a shawl or light blanket and a water bottle.
            Check with us before you come to see if you need your own yoga mat.
          </p>
          <h3 className="font-display text-2xl text-primary">Good to know</h3>
          <ul className="list-disc space-y-2 pl-5">
            <li>Please arrive 10 to 15 minutes early.</li>
            <li>Eat light before the session.</li>
            <li>Keep your phone on silent.</li>
            <li>Follow the farm team’s guidance around the animals.</li>
          </ul>
          <div className="rounded-lg bg-cream-bg p-4 space-y-2">
            <p>
              If you are pregnant, have a pacemaker, epilepsy, a recent injury or surgery, or are
              sensitive to sound, please check with your doctor and tell us before booking.
            </p>
            <p>This session is for relaxation and does not replace medical treatment.</p>
          </div>
        </div>
      </div>
    </article>
  );
}
