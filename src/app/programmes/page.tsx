import { SectionHeading } from "@/components/SectionHeading";

export default function ProgrammesPage() {
  const programmes = [
    {
      title: "1. Widow Support Programme",
      description: "We want to help widows overcome hardship and rebuild their confidence and independence.",
      bullets: [
        "Food and essential items.",
        "Clothing and household support.",
        "Skills training.",
        "Small-business and livelihood support.",
        "Emotional and community support.",
        "Educational support for children of vulnerable families.",
        "Referrals to appropriate services.",
      ],
    },
    {
      title: "2. Child Support & Education",
      description: "We believe education can open doors and change lives.",
      bullets: [
        "School supplies.",
        "Educational assistance.",
        "Learning materials.",
        "Mentoring and encouragement.",
        "Community educational initiatives.",
        "Support for families facing barriers to education.",
      ],
    },
    {
      title: "3. Women Empowerment",
      description: "We want women to have opportunities to develop skills and improve their economic independence.",
      bullets: [
        "Vocational skills training.",
        "Entrepreneurship support.",
        "Financial literacy.",
        "Mentoring.",
        "Community networking.",
        "Livelihood development.",
      ],
    },
    {
      title: "4. Food & Essential Relief",
      description: "Where resources permit, we aim to provide essential assistance to people experiencing immediate hardship.",
      bullets: [
        "Food parcels.",
        "Clothing.",
        "Hygiene items.",
        "Household essentials.",
        "Emergency support.",
      ],
    },
    {
      title: "5. Health & Wellbeing",
      description: "We believe health is an important part of human dignity.",
      bullets: [
        "Where appropriate and through qualified professionals or partners, we aim to support health awareness, wellbeing initiatives and access to relevant services.",
      ],
    },
    {
      title: "6. Community Development",
      description: "We want to work alongside communities to identify their needs and develop practical solutions.",
      bullets: [
        "Our long-term goal is to support initiatives that encourage stronger, healthier and more resilient communities.",
      ],
    },
  ];

  return (
    <main className="py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Our Programmes"
          title="Turning Compassion Into Action"
          description="Our programmes will develop according to community needs, available resources and partnerships."
        />

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programmes.map((programme) => (
            <div
              key={programme.title}
              className="elevation-1 glass-card flex flex-col rounded-2xl p-6 transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="font-display text-xl font-semibold text-primary-950 dark:text-white">
                {programme.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {programme.description}
              </p>
              <ul className="mt-4 flex-1 list-disc space-y-1.5 pl-5 text-sm text-text-muted marker:text-gold-500">
                {programme.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="prose-site mx-auto mt-20 max-w-3xl">
          <hr className="my-12 border-border-base dark:border-white/10" />

          <h2 className="text-center">OUR WORK WITH WIDOWS</h2>
          <h3 className="text-center !mt-2">Standing With Widows</h3>
          <p className="mt-6">
            At LUCIANA-REV CHARITY FOUNDATION, widows are an important part of
            our mission.
          </p>
          <p>
            We recognise that losing a spouse can create emotional, financial
            and social challenges, particularly when a woman is responsible for
            children or other family members.
          </p>
          <p>
            We want to stand beside widows with compassion rather than
            judgement.
          </p>
          <p>
            Our goal is not simply to give temporary assistance. Where possible,
            we want to help widows move towards independence through skills,
            education, livelihood opportunities, mentoring and practical support.
          </p>
          <p className="font-semibold text-gold-700 dark:text-gold-400 italic text-center text-xl my-8">
            Every widow has a story. Every widow deserves dignity. Every widow
            deserves hope.
          </p>

          <hr className="my-12 border-border-base dark:border-white/10" />

          <h2 className="text-center">INTERNATIONAL VISION</h2>
          <h3 className="text-center !mt-2">Local Compassion. Global Vision.</h3>
          <p className="mt-6">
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
          <div className="grid sm:grid-cols-2 gap-2">
            <ul>
              <li>International charitable organisations.</li>
              <li>Community organisations.</li>
              <li>Businesses.</li>
              <li>Churches and faith-based organisations.</li>
              <li>Foundations.</li>
            </ul>
            <ul>
              <li>Volunteers.</li>
              <li>Professionals.</li>
              <li>Donors and philanthropists.</li>
              <li>Community leaders.</li>
            </ul>
          </div>
          <p className="mt-4 font-semibold text-primary-950 text-center dark:text-white">
            Together, we can reach further, serve better and create greater impact.
          </p>

          <hr className="my-12 border-border-base dark:border-white/10" />

          <h2 className="text-center">HOW WE WORK</h2>
          <h3 className="text-center !mt-2">Compassion With Responsibility</h3>
          <p className="mt-6">
            We believe good intentions must be matched with responsible action.
          </p>
          <p>We aim to:</p>
          <ol className="!list-decimal">
            <li>Listen to the needs of communities.</li>
            <li>Identify genuine areas of need.</li>
            <li>Develop practical programmes.</li>
            <li>Work with appropriate partners.</li>
            <li>Use available resources responsibly.</li>
            <li>Monitor the outcomes of our projects.</li>
            <li>Learn from our experiences.</li>
            <li>Continue improving our services.</li>
          </ol>
          <p className="font-semibold text-primary-950 mt-6 dark:text-white">
            Our goal is to create support that is meaningful, respectful and sustainable.
          </p>
        </div>
      </div>
    </main>
  );
}