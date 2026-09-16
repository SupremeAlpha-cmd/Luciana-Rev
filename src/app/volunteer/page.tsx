import { PageIntro } from "@/components/PageIntro";
import { VolunteerForm } from "@/components/VolunteerForm";

const activities = [
  "Community projects",
  "Fundraising",
  "Events",
  "Administrative support",
  "Skills training",
  "Outreach",
  "Communications",
  "Professional services",
];

export default function VolunteerPage() {
  return (
    <>
      <PageIntro
        eyebrow="Get Involved"
        title="Become a Volunteer"
      >
        <p>
          We welcome people who want to use their time and skills to support
          our work.
        </p>
      </PageIntro>

      <section className="py-14 sm:py-16">
        <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div className="prose-site">
            <p>
              Volunteers are essential to our mission. They may be able to
              assist with:
            </p>
            <ul>
              {activities.map((activity) => (
                <li key={activity}>{activity}</li>
              ))}
            </ul>
            <p>
              Whether you can give a few hours or a few days, your help can make
              a real difference to someone facing a difficult season.
            </p>
          </div>
          <VolunteerForm />
        </div>
      </section>
    </>
  );
}