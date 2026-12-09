import { motion } from 'motion/react';
import portrait480 from '../../assets/idunn-portrait-480.webp';
import portrait960 from '../../assets/idunn-portrait-960.webp';

const PORTRAIT_WIDTH = 960;
const PORTRAIT_HEIGHT = 1280;

export function About() {
  return (
    <section id="about" className="scroll-mt-20 py-24 md:py-32 bg-stone-50">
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
            Um mig
          </h2>

          <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-start">
            <div className="md:col-span-5">
              <img
                src={portrait960}
                srcSet={`${portrait480} 480w, ${portrait960} 960w`}
                sizes="(min-width: 768px) 400px, 100vw"
                width={PORTRAIT_WIDTH}
                height={PORTRAIT_HEIGHT}
                loading="lazy"
                decoding="async"
                alt="Iðunn Garðarsdóttir"
                className="w-full h-auto object-cover grayscale-[20%]"
              />
            </div>

            <div className="md:col-span-7 space-y-6 text-stone-600 leading-relaxed">
              <p>
                Ég er íslenskufræðingur og lögfræðingur og tek að mér prófarkalestur og tengd verkefni af öllum stærðum og gerðum. Ég hef lesið yfir kennslubækur í lögfræði, greinar, lokaritgerðir og skýrslur og í störfum mínum hef ég öðlast dýrmæta reynslu af textagerð, prófarkalestri, verkefnastjórnun og fjölbreyttum lögfræðilegum verkefnum.
              </p>

              <p>
                Ég lauk BA-gráðu í íslensku frá Háskóla Íslands árið 2013, BA-prófi í lögfræði árið 2015 og meistaraprófi í lögfræði árið 2017. Samhliða námi starfaði ég sem prófarkalesari á Fréttablaðinu og síðar sem löglærður fulltrúi hjá Juris lögmannsstofu (2015-2017). Á árunum 2017-2024 starfaði ég sem aðstoðarmaður ráðherra í þremur ráðuneytum; heilbrigðisráðuneytinu (2017-2021), matvælaráðuneytinu (2021-2024) og innviðaráðuneytinu (2024). Nú starfa ég sem lögfræðingur á skrifstofu forstjóra Landspítala.
              </p>

              <p>
                Mín helstu áhugamál eru bókmenntir, tungumál, femínismi, stjórnmál og kaffidrykkja. Ef þú vilt vita meira um verð eða fyrirkomulag vinnunnar, hafðu endilega samband.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
