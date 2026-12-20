import Image from "next/image";
import Link from "next/link";

/* Full-bleed hero matching the approved mockup: photo, plum scrim,
   mission line with serif-italic "Hope.", subline, single Donate button. */
export function Hero() {
  return (
    <section className="hero">
      <Image
        src="/images/hero-children.jpg"
        alt="Children in school uniform supported through Luciana-Rev Charity Foundation schools"
        fill
        priority
        sizes="100vw"
        className="ph object-cover"
      />
      <div aria-hidden="true" className="scrim" />
      <div className="hero-in">
        <h1>
          Giving <em>Hope.</em> Changing Lives. Restoring Human Dignity.
        </h1>
        <p className="sub">
          At Luciana-Rev Charity Foundation, we stand with widows, vulnerable
          children, struggling families, and marginalised communities across
          Nigeria and beyond.
        </p>
        <Link href="#donate-card" className="btn-gold">
          Donate
        </Link>
      </div>
    </section>
  );
}
