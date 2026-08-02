import BookButton from "./BookButton";
import { InstaArt } from "./Art";
import { Arrow } from "./Icons";
import { site } from "@/lib/site";

const tiles = [
  { tint: "i1", cx: 70, cy: 70, r: 60 },
  { tint: "i2", cx: 140, cy: 130, r: 65 },
  { tint: "i3", cx: 90, cy: 140, r: 60 },
  { tint: "i2", cx: 60, cy: 120, r: 55 },
  { tint: "i1", cx: 130, cy: 70, r: 58 },
  { tint: "i2", cx: 100, cy: 100, r: 62 },
] as const;

const links = [
  { href: "#treatments", label: "Treatments" },
  { href: "#reviews", label: "Reviews" },
  { href: "#gallery", label: "Gallery" },
  { href: "#visit", label: "Visit" },
];

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <span className="mark mark-light" />
            <p>
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.phone.display}
            </p>
            <BookButton variant="white" className="foot-cta">
              Book now <Arrow />
            </BookButton>
          </div>

          <div>
            <div className="ft">Explore</div>
            <div className="flinks">
              {links.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="ft">On Instagram</div>
            <div className="insta">
              {tiles.map((t, i) => (
                <a href="#" aria-label="Instagram post" key={i}>
                  <InstaArt tint={t.tint} cx={t.cx} cy={t.cy} r={t.r} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="fbot">
          <span>
            © {new Date().getFullYear()} {site.name} · Cheltenham, United Kingdom
          </span>
          <span>Appointments by Shellie</span>
        </div>
      </div>
    </footer>
  );
}
