import { SectionHeading } from "@/components/SectionHeading";
import { contact, registration, socials } from "@/data/site";
import { Button } from "@/components/Button";

export default function ContactPage() {
  const faqs = [
    {
      q: "Where does LUCIANA-REV CHARITY FOUNDATION operate?",
      a: "The foundation is registered in Nigeria and our work begins with communities where we can provide meaningful support. Our long-term vision is to develop appropriate partnerships that allow us to extend our impact internationally.",
    },
    {
      q: "Who do you support?",
      a: "Our focus includes vulnerable individuals, widows, women, children, families and communities experiencing hardship.",
    },
    {
      q: "How can I help?",
      a: "You can donate, volunteer, partner with us, support our fundraising activities or share our work with others.",
    },
    {
      q: "Can organisations partner with you?",
      a: "Yes. We welcome discussions with organisations and individuals who share our commitment to supporting vulnerable communities.",
    },
    {
      q: "How can I donate?",
      a: "Use the secure donation options provided on our official website.",
    },
    {
      q: "Can I volunteer?",
      a: "Yes. Please complete our volunteer form and our team can contact you regarding available opportunities.",
    },
  ];

  return (
    <main className="py-16 sm:py-24">
      <div className="container-site">
        <SectionHeading
          eyebrow="Contact Us"
          title="We Would Love To Hear From You"
          description="Whether you want to support our work, volunteer, partner with us or learn more about our programmes, please get in touch."
        />

        <div className="mx-auto mt-16 grid max-w-6xl gap-12 lg:grid-cols-2">
          {/* Contact Details */}
          <div>
            <div className="rounded-md border border-primary-200 bg-mist p-8 elevation-1">
              <h3 className="font-display text-2xl font-semibold text-primary-900">
                LUCIANA-REV CHARITY FOUNDATION
              </h3>
              <div className="mt-4 space-y-2 text-sm text-ink/80">
                <p>Registration Number: {registration.number}</p>
                <p>Tax Identification Number: {registration.tin}</p>
                <p>Registered in {registration.country}</p>
              </div>

              <div className="mt-8 space-y-4">
                <div>
                  <p className="text-xs font-bold tracking-wide text-primary-500 uppercase">
                    Email
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 block font-medium text-primary-900 hover:text-primary-700"
                  >
                    {contact.email}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wide text-primary-500 uppercase">
                    Telephone
                  </p>
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, "")}`}
                    className="mt-1 block font-medium text-primary-900 hover:text-primary-700"
                  >
                    {contact.phone}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wide text-primary-500 uppercase">
                    Address
                  </p>
                  <p className="mt-1 text-primary-900">{contact.address}</p>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-xs font-bold tracking-wide text-primary-500 uppercase">
                  Social Media
                </p>
                <ul className="mt-3 flex gap-3">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-primary-700 text-sm font-semibold text-white transition-colors hover:bg-primary-800"
                        aria-label={social.label}
                      >
                        {social.label[0]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-primary-900">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="mt-2 block w-full rounded-sm border border-primary-200 px-4 py-3 text-ink shadow-sm transition-colors focus:border-primary-700 focus:outline-none focus:ring-1 focus:ring-primary-700"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-primary-900">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="mt-2 block w-full rounded-sm border border-primary-200 px-4 py-3 text-ink shadow-sm transition-colors focus:border-primary-700 focus:outline-none focus:ring-1 focus:ring-primary-700"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-primary-900">
                  Subject / Inquiry Type
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="mt-2 block w-full rounded-sm border border-primary-200 px-4 py-3 text-ink shadow-sm transition-colors focus:border-primary-700 focus:outline-none focus:ring-1 focus:ring-primary-700"
                >
                  <option>General Inquiry</option>
                  <option>Volunteer</option>
                  <option>Partner With Us</option>
                  <option>Donation Support</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-primary-900">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="mt-2 block w-full rounded-sm border border-primary-200 px-4 py-3 text-ink shadow-sm transition-colors focus:border-primary-700 focus:outline-none focus:ring-1 focus:ring-primary-700"
                />
              </div>
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mx-auto mt-24 max-w-4xl">
          <SectionHeading
            title="Frequently Asked Questions"
          />
          <div className="mt-12 space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="rounded-md border border-primary-100 bg-white p-6 elevation-1">
                <h4 className="font-display text-lg font-semibold text-primary-900">
                  {faq.q}
                </h4>
                <p className="mt-3 text-ink/80">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}