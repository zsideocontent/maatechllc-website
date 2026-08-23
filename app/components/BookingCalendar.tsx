"use client";

// Same GoHighLevel booking widget used on muhammadaliahmad.com (Ahmad's
// personal site). The iframe is hidden on small screens in favor of a plain
// link, mirroring that site's approach, since a 700px-tall booking iframe
// does not scroll reliably on mobile Safari.
const BOOKING_URL = "https://api.leadconnectorhq.com/widget/booking/DXCxkpqPmkaXUrOR3iDD";

export default function BookingCalendar() {
  return (
    <div className="neo-raised rounded-[2rem] p-4 sm:p-6">
      {/* Calendar: desktop/tablet embed */}
      <div className="hidden md:block overflow-hidden rounded-[1.5rem]">
        <iframe
          src={BOOKING_URL}
          title="Book a call with MAA Tech Agency"
          style={{ width: "100%", border: "none", minHeight: 700 }}
          allow="payment; camera; microphone; clipboard-write"
          allowFullScreen
        />
      </div>

      {/* Calendar: mobile fallback button */}
      <div className="md:hidden flex flex-col items-center gap-5 text-center py-12 px-4">
        <p className="text-slate-500 text-sm leading-relaxed">
          Tap below to pick a time that works for you.
        </p>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-full bg-[#6C3FF5] px-8 py-4 text-sm font-bold text-white hover:bg-[#5a32d4] transition-colors"
        >
          Pick a Time &rarr;
        </a>
      </div>
    </div>
  );
}
