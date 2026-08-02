"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Reveal from "./Reveal";
import Art from "./Art";
import { item } from "@/lib/motion";

const shots = [
  { variant: "tallA", src: "/images/gallery-brows.jpg", label: "Brow Threading & Tinting" },
  { variant: "wideA", src: "/images/gallery-lashes.jpg", label: "Lash Lift & Tint" },
  { variant: "wideB", src: "/images/gallery-pedicure.jpg", label: "Luxury Spa Pedicure" },
  { variant: "tallB", src: "/images/detail-nails.jpg", label: "Gel Manicure Art" },
  { variant: "wideC", src: "/images/shellie-working.jpg", label: "1:1 Treatment with Shellie" },
  { variant: "wideA", src: "/images/hero-salon.jpg", label: "The Cheltenham Studio" },
] as const;

export default function Gallery() {
  return (
    <section className="sec sec-sand" id="gallery">
      <div className="wrap">
        <Reveal className="head">
          <span className="eyebrow">Gallery</span>
          <h2>
            Recent work, <span className="it gt">up close.</span>
          </h2>
        </Reveal>

        <Reveal kind="stagger" className="gal">
          {shots.map((s, i) => (
            <motion.a className="shot" href="#booking" aria-label={s.label} key={i} variants={item}>
              <Art variant={s.variant} />
              {s.src && (
                <Image
                  src={s.src}
                  alt={s.label}
                  fill
                  sizes="(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              )}
              <div className="veil">
                <span>{s.label}</span>
              </div>
            </motion.a>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
