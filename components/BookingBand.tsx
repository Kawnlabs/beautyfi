"use client";

import Image from "next/image";
import Reveal from "./Reveal";
import BookButton from "./BookButton";
import { Arrow } from "./Icons";
import { site } from "@/lib/site";

export default function BookingBand() {
  return (
    <section className="sec" id="booking" style={{ paddingBlock: "0 var(--s8)" }}>
      <div className="wrap">
        <Reveal kind="scale" className="band">
          <div className="glow" style={{ width: 420, height: 420, opacity: 0.3, top: -190, left: -80 }} />
          <div className="glow" style={{ width: 340, height: 340, opacity: 0.2, bottom: -180, right: -60 }} />
          
          <span className="eyebrow in">Appointments &amp; Reservations</span>
          
          <h2 style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)", marginBottom: "var(--s2)" }}>
            There&apos;s a chair
            <br />
            with your name on it.
          </h2>
          
          <p style={{ fontSize: "1.05rem", opacity: 0.95, maxWidth: "52ch", margin: "var(--s2) auto var(--s4)" }}>
            Shellie's private 1:1 salon on Berkeley Mews. Dedicated, unhurried treatment time—no waiting lists or shared rooms.
          </p>

          {/* Chair Photo Bento Frame */}
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "480px",
              height: "260px",
              margin: "0 auto var(--s4)",
              borderRadius: "var(--r3)",
              overflow: "hidden",
              boxShadow: "0 16px 40px rgba(0,0,0,0.3)",
              border: "2px solid rgba(255,255,255,0.3)",
            }}
          >
            <Image
              src="/images/chair-booking.jpg"
              alt="Plush treatment chair at Beautyfi Cheltenham"
              fill
              priority
              sizes="(max-width: 720px) 100vw, 480px"
              style={{ objectFit: "cover" }}
            />
          </div>

          <div style={{ fontSize: "0.92rem", opacity: 0.9, marginTop: "var(--s2)", fontWeight: 600 }}>
            📍 {site.address.line1}, {site.address.line2} &nbsp;·&nbsp; 🕒 Weekdays 9am–5pm, Sat until 3pm
          </div>

          <span className="spark-wrap" style={{ marginTop: "var(--s4)" }}>
            <BookButton variant="white" shine>
              Book your 1:1 treatment <Arrow />
            </BookButton>
            <i className="sp" />
            <i className="sp" />
            <i className="sp" />
          </span>
        </Reveal>
      </div>
    </section>
  );
}
