import { PageIntro } from "@/components/PageIntro";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "International Vision",
  description:
    "Local compassion, global vision — LUCIANA-REV CHARITY FOUNDATION was established in Nigeria with a long-term vision for international partnerships.",
  path: "/about/international-vision/",
});

export default function InternationalVisionPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Us"
        title="International Vision"
      >
        <p>Local compassion. Global vision.</p>
      </PageIntro>

      <section className="py-14 sm:py-16">
        <div className="container-site prose-site max-w-4xl">
          <p>
            LUCIANA-REV CHARITY FOUNDATION was established in Nigeria, but our
            vision is not limited by borders.
          </p>
          <p>
            We believe that poverty, vulnerability and hardship are challenges
            that communities around the world face in different ways.
          </p>
          <p>
            Our long-term ambition is to develop meaningful partnerships with
            people and organisations internationally so that we can share
            resources, knowledge, skills and opportunities with communities in
            need.
          </p>
          <p>As our capacity grows, we hope to collaborate with:</p>
          <ul>
            <li>International charitable organisations.</li>
            <li>Community organisations.</li>
            <li>Businesses.</li>
            <li>Churches and faith-based organisations.</li>
            <li>Foundations.</li>
            <li>Volunteers.</li>
            <li>Professionals.</li>
            <li>Donors and philanthropists.</li>
            <li>Community leaders.</li>
          </ul>
          <p>
            Together, we can reach further, serve better and create greater
            impact.
          </p>
        </div>
      </section>
    </>
  );
}