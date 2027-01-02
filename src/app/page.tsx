import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/Hero";
import { PartnershipSection } from "@/components/PartnershipSection";
import { FounderTeaser } from "@/components/FounderTeaser";
import { programmes } from "@/data/programmes";
import { foundationSchools } from "@/data/schools";
import { registration, site } from "@/data/site";

/* Homepage rebuilt to match the approved mockup
   (luciana-rev-homepage-mockup) section-for-section, with all details
   from the current build. No invented stats; no SCUML in trust strip. */

const panelLines: Record<string, string> = {
  "widow-support": "Widows at the heart of our mission",
  "child-support-education": "Every child deserves the chance to learn",
  "women-empowerment": "Skills that build independence",
  "food-essential-relief": "Practical support in urgent hardship",
  "health-wellbeing": "Health is part of human dignity",
  "community-development": "No one is forgotten",
  "voice-of-restoration": "Every life matters. Nobody should be forgotten",
};

export default function HomePage() {
  return (
    <div className="mh">
      <Hero />

      {/* Giving card — below the hero fold */}
      <section id="donate-card" className="give-sec scroll-mt-16">
        <div className="wrap give-grid">
          <div className="give-copy">
            <p className="kicker">Standing with them</p>
            <h2 className="sec">Together, we can make a difference.</h2>
            <p className="lede">
              You are not forgotten. There is hope. When you give, you stand
              with widows and bereaved women, vulnerable children, struggling
              families and marginalised communities.
            </p>
            <p className="assure">
              Every donation is documented and deployed with full
              accountability.
            </p>
          </div>
          <div>
            <Link href="/donate/" className="btn-gold">Donate now</Link>
            <p className="fine" style={{ marginTop: 14 }}>
              Give once or monthly, in naira, dollars or pounds — and choose
              an ongoing project to support.
            </p>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <div className="trust">
        <div className="wrap">
          <span>
            <b>CAC: {registration.number}</b> · Incorporated {registration.date}
          </span>
          <span>
            <b>Two pillars</b> · Relief &amp; sustainable empowerment
          </span>
          <span>
            <b>Zero tolerance</b> for misappropriation &amp; waste
          </span>
        </div>
      </div>

      {/* Programmes */}
      <section className="blk">
        <div className="wrap">
          <p className="kicker">Our guiding philosophy</p>
          <h2 className="sec">Dignity through compassion</h2>
          <p className="lede">
            True charity goes beyond short-term handouts. We build sustainable
            pathways that allow people to recover self-esteem, master
            practical vocations, and provide for their households — through
            two pillars: relief, and empowerment.
          </p>
          <div className="progs">
            {programmes.map((programme) => (
              <Link
                key={programme.slug}
                href={`/programmes/${programme.slug}/`}
                className="prog"
              >
                <div className="panel" aria-hidden="true">
                  {panelLines[programme.slug] ?? programme.title}
                </div>
                <div className="bd">
                  <h4>{programme.title}</h4>
                  <p>{programme.summary}</p>
                  <span className="more">Learn more →</span>
                </div>
              </Link>
            ))}
          </div>
          <p className="schools">
            <b>Foundation-owned schools:</b>{" "}
            <b>{foundationSchools[0].name}</b> — excellence in moral &amp;
            academic education, with tuition assistance for vulnerable
            children; and <b>{foundationSchools[1].name}</b> — building
            strong foundations for future leaders.{" "}
            <Link href="/programmes/schools/" className="more" style={{ fontWeight: 700, color: "var(--gold-dark)", display: "inline-flex", minHeight: 48, alignItems: "center" }}>
              About our schools →
            </Link>
          </p>
        </div>
      </section>

      {/* Founder story teaser */}
      <FounderTeaser />

      {/* Partnership — visible on homepage */}
      <PartnershipSection />

      {/* Mission / transparency */}
      <section className="blk where">
        <div className="wrap">
          <p className="kicker">Our mission</p>
          <h2 className="sec">Compassion in action</h2>
          <p className="lede">
            To provide compassionate support, empowerment, and opportunities
            for vulnerable people and communities — helping individuals move
            from hardship towards hope, dignity, and self-reliance. Our
            vision: a world where no one is forgotten.
          </p>
          <div className="split">
            <div>
              <p style={{ fontWeight: 700, marginBottom: 9 }}>
                Transparency &amp; accountability — as the foundation grows,
                we will publish:
              </p>
              <ul className="acct">
                <li>Projects completed and community programmes</li>
                <li>Funds raised, and how donations are used</li>
                <li>Partnerships, annual activities and achievements</li>
              </ul>
              <p className="fine" style={{ marginTop: 15 }}>
                We will never publish made-up numbers. Our impact figures
                will be based on our actual work.
              </p>
            </div>
            <div className="reg">
              <h4>Registered &amp; accountable</h4>
              <ul>
                <li>
                  <b>CAC registration {registration.number}</b> — incorporated{" "}
                  {registration.date}, Corporate Affairs Commission,{" "}
                  {registration.country}
                </li>
                <li>
                  <b>TIN {registration.tin}</b>
                </li>
                <li>
                  Donations processed securely via <b>Flutterwave</b> — card,
                  bank transfer &amp; USSD
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our message */}
      <section className="blk">
        <div className="wrap story">
          <div className="ph-wrap">
            <Image
              src="/images/hero-children.jpg"
              alt="Children in school uniform supported through Luciana-Rev Charity Foundation schools"
              fill
              sizes="(max-width: 860px) 100vw, 560px"
              className="object-cover object-top"
            />
          </div>
          <div>
            <p className="kicker">Our message</p>
            <blockquote>&ldquo;{site.message}&rdquo;</blockquote>
            <cite>
              — LUCIANA-REV CHARITY FOUNDATION, STANDING WITH WIDOWS &amp;
              BEREAVED WOMEN, VULNERABLE CHILDREN, STRUGGLING FAMILIES AND
              MARGINALISED COMMUNITIES
            </cite>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta">
        <h2>Give today, help someone tomorrow, change a life</h2>
        <p>
          Your generosity reaches people who need food, education, skills, or
          practical support. Every donation is documented and deployed with
          full accountability.
        </p>
        <Link href="/donate/" className="btn-gold">
          Donate now
        </Link>
      </section>
    </div>
  );
}
