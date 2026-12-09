import { motion } from 'motion/react';

const SERVICES = [
  {
    title: 'Prófarkalestur',
    skills: ['Málfarsráðgjöf', 'Yfirlestur', 'Leiðrétting texta'],
  },
  {
    title: 'Textagerð',
    skills: ['Ráðgjöf við greina- og skýrsluskrif', 'Textaskrif að beiðni viðskiptavinar'],
  },
] as const;

export function Services() {
  return (
    <section id="services" className="scroll-mt-20 py-24 md:py-32 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          className="max-w-5xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <h2
            className="text-4xl md:text-5xl text-stone-900 text-center mb-16"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Hvað get ég gert fyrir þig?
          </h2>

          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            {SERVICES.map((service) => (
              <div key={service.title} className="border-t border-stone-300 pt-8">
                <h3
                  className="text-3xl mb-6 text-stone-900"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {service.title}
                </h3>
                <ul className="space-y-3 list-disc pl-5 marker:text-amber-700 text-stone-600">
                  {service.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
