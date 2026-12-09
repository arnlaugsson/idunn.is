import { Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';
import { trackEvent } from '../analytics';

const CONTACT_LINKS = [
  {
    icon: Mail,
    label: 'Netfang',
    event: 'contact-email',
    value: 'idunng@gmail.com',
    href: 'mailto:idunng@gmail.com',
    external: false,
  },
  {
    icon: Phone,
    label: 'Sími',
    event: 'contact-phone',
    value: '663 3617',
    href: 'tel:+3546633617',
    external: false,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    event: 'contact-linkedin',
    value: 'Skoða prófíl',
    href: 'https://www.linkedin.com/in/idunng/',
    external: true,
  },
] as const;

const LOCATION = 'Reykjavík, Ísland';

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-16">
            <h2
              className="text-4xl md:text-5xl text-stone-900 mb-6"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Hafðu samband
            </h2>
            <div aria-hidden="true" className="w-16 h-px bg-amber-700 mx-auto mb-8" />
            <p className="text-stone-600 max-w-xl mx-auto leading-relaxed">
              Ég er laus til að ræða verkefni og hvernig ég get aðstoðað þig.
              Hafðu samband fyrir frekari upplýsingar – eða bara til að spekúlera yfir kaffibolla!
            </p>
          </div>

          <ul className="grid sm:grid-cols-3 gap-6">
            {CONTACT_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => trackEvent(item.event, item.label)}
                  {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="group block h-full text-center p-8 border border-stone-200 hover:border-stone-400 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700 focus-visible:ring-offset-2"
                >
                  <item.icon className="w-5 h-5 text-amber-700 mx-auto mb-4" strokeWidth={1.5} aria-hidden="true" />
                  <span className="block text-xs tracking-[0.2em] uppercase text-stone-600 mb-3">
                    {item.label}
                  </span>
                  <span className="text-stone-900 group-hover:text-amber-700 transition-colors">
                    {item.value}
                  </span>
                  {item.external && <span className="sr-only"> (opnast í nýjum flipa)</span>}
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-10 flex items-center justify-center gap-2 text-stone-600">
            <MapPin className="w-4 h-4 text-amber-700" strokeWidth={1.5} aria-hidden="true" />
            {LOCATION}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
