import { registration, site } from "@/data/site";
import { ButtonLink } from "./Button";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-800 via-primary-700 to-primary-900">
      <div className="container-site relative grid items-center gap-12 py-20 sm:py-24 lg:grid-cols-2">
        <div>
          <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Welcome to {site.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
            {site.purpose}
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="/donate/" variant="white" size="lg">
              Donate Now
            </ButtonLink>
            <ButtonLink href="/get-involved/" variant="outlineWhite" size="lg">
              Become a Volunteer
            </ButtonLink>
            <ButtonLink href="/programmes/" variant="outlineWhite" size="lg">
              Our Programmes
            </ButtonLink>
            <ButtonLink href="/get-involved/" variant="outlineWhite" size="lg">
              Partner With Us
            </ButtonLink>
          </div>
        </div>
        <div className="hidden lg:block">
          <PhotoPlaceholder
            label="Giving Hope. Changing Lives."
            note="Photograph of our work coming soon"
          />
        </div>
      </div>
    </section>
  );
}