import { SectionHeading } from "@/components/SectionHeading";
import { faqs } from "@/data/faq";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Contact LUCIANA-REV CHARITY FOUNDATION to donate, volunteer, partner or ask about our programmes supporting widows, children, women and families in Nigeria.",
  path: "/contact/",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};
import { contact, registration, socials } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";
import { FaqList } from "@/components/FaqList";
import { EnvelopeSimple as Mail, Phone, MapPin } from "@phosphor-icons/react/dist/ssr";
import { FacebookIcon, InstagramIcon, YouTubeIcon, TikTokIcon } from "@/components/SocialIcons";

const socialIconMap: Record<string, React.FC<{ className?: string }>> = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  YouTube: YouTubeIcon,
  TikTok: TikTokIcon,
};

export default function ContactPage() {
  return (
    <main className="py-16 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="container-site">
        <SectionHeading
          eyebrow="Contact Us"
          title="We Would Love To Hear From You"
          description="Whether you want to support our work, volunteer, partner with us or learn more about our programmes, please get in touch."
        />

        <div className="mx-auto mt-16 grid max-w-6xl gap-12 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="lg:col-span-5">
            <div className="elevation-1 glass-card min-w-0 rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-primary-950 dark:text-white">
                LUCIANA-REV CHARITY FOUNDATION
              </h3>
              <div className="mt-4 space-y-1.5 text-sm text-text-muted">
                <p>CAC Registration: <strong className="font-semibold text-text-main">{registration.number}</strong></p>
                <p>Tax ID (TIN): <strong className="font-semibold text-text-main">{registration.tin}</strong></p>
                <p>Registered in {registration.country}</p>
              </div>

              <div className="mt-8 space-y-5">
                <div>
                  <p className="text-xs font-bold tracking-widest text-gold-700 uppercase dark:text-gold-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 flex min-h-[48px] items-center gap-2 font-medium text-text-main transition-colors hover:text-primary-700 dark:hover:text-gold-300"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-primary-600 dark:text-gold-400" />
                    <span className="min-w-0 break-all">{contact.email}</span>
                  </a>
                </div>
                {contact.phone && (
                  <div>
                    <p className="text-xs font-bold tracking-widest text-gold-700 uppercase dark:text-gold-400">
                      Telephone
                    </p>
                    <a
                      href={`tel:${contact.phone.replace(/\s/g, "")}`}
                      className="mt-1 flex min-h-[48px] items-center gap-2 font-medium text-text-main transition-colors hover:text-primary-700 dark:hover:text-gold-300"
                    >
                      <Phone className="h-4 w-4 text-primary-600 dark:text-gold-400" />
                      <span>{contact.phone}</span>
                    </a>
                  </div>
                )}
                {contact.address && (
                  <div>
                    <p className="text-xs font-bold tracking-widest text-gold-700 uppercase dark:text-gold-400">
                      Address
                    </p>
                    <div className="mt-1 flex items-start gap-2 text-text-main">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary-600 dark:text-gold-400" />
                      <span>{contact.address}</span>
                    </div>
                  </div>
                )}
              </div>

              {socials.length > 0 && (
              <div className="mt-8 pt-4 border-t border-border-base dark:border-white/10">
                <p className="text-xs font-bold tracking-widest text-gold-700 uppercase dark:text-gold-400">
                  Connect With Us
                </p>
                <ul className="mt-3 flex gap-3">
                  {socials.map((social) => {
                    const Icon = socialIconMap[social.label];
                    return Icon ? (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border-base bg-surface-alt text-text-muted transition-all hover:-translate-y-0.5 hover:border-gold-500 hover:text-primary-900 dark:border-white/10 dark:hover:text-gold-300"
                          aria-label={social.label}
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
              )}
            </div>
          </div>

          {/* Contact Form with Formspree */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mx-auto mt-24 max-w-4xl">
          <SectionHeading
            eyebrow="Help & Answers"
            title="Frequently Asked Questions"
            description="Find quick answers to common questions about our mission and operations."
          />
          <FaqList />
        </div>
      </div>
    </main>
  );
}