import { CTABanner } from "@/components/CTABanner";
import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Vision & Mission",
  description:
    "A world where no one is forgotten, brought closer through compassion in action — the vision and mission of LUCIANA-REV CHARITY FOUNDATION.",
  path: "/about/vision-and-mission/",
});

export default function VisionMissionPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Us"
        title="Our Vision & Mission"
      >
        <p>
          A world where no one is forgotten, brought closer through compassion
          in action.
        </p>
      </PageIntro>

      <section className="py-14 sm:py-16">
        <div className="container-site prose-site max-w-4xl">
          <h2>Our Vision — A World Where No One Is Forgotten</h2>
          <p>
            Our vision is to see communities where vulnerable people are
            treated with dignity and given opportunities to thrive.
          </p>
          <p>We dream of a future where:</p>
          <ul>
            <li>Widows are supported and empowered.</li>
            <li>Children are protected and given opportunities to learn.</li>
            <li>Families facing poverty can access practical support.</li>
            <li>Vulnerable people can develop skills and become self-reliant.</li>
            <li>Communities can work together to overcome hardship.</li>
            <li>People in crisis can find hope and encouragement.</li>
            <li>
              Individuals and organisations around the world can come together
              to make a difference.
            </li>
          </ul>
          <p>
            Our long-term vision is to develop an organisation capable of
            creating positive change both in Nigeria and, through appropriate
            partnerships and development, in communities internationally.
          </p>

          <h2>Our Mission — Compassion in Action</h2>
          <p>
            Our mission is to identify people and communities facing hardship
            and provide practical, compassionate and sustainable support.
          </p>
          <p>We aim to:</p>
          <ol>
            <li>Support vulnerable families.</li>
            <li>Provide assistance to widows and vulnerable women.</li>
            <li>Support children and young people.</li>
            <li>Encourage education and skills development.</li>
            <li>Promote health and wellbeing.</li>
            <li>Provide emergency and humanitarian assistance where possible.</li>
            <li>Empower people towards financial independence.</li>
            <li>Support community development.</li>
            <li>Encourage volunteering and community participation.</li>
            <li>Build partnerships that increase our ability to serve people in need.</li>
          </ol>
        </div>
      </section>

      <CTABanner />
    </>
  );
}