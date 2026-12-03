import SectionLabel from '@/components/ui/SectionLabel'
import FadeUp from '@/components/ui/FadeUp'
import ContactLinks from '@/components/ui/ContactLinks'

const footerLockup = (
  <span className="flex items-center gap-2 whitespace-nowrap font-sans text-light-gray max-md:hidden">
    <span className="font-bold text-caption uppercase text-off-white">Diego Suarez</span>
    <span className="font-normal text-body1">/</span>
    <span className="font-normal text-caption uppercase">Digital Product Design</span>
  </span>
)

export default function Contact() {
  return (
    <section id="contact">
      <div className="max-w-[var(--page-max-width)] mx-auto px-section-x py-section-y">
        <FadeUp>
          <SectionLabel className="mb-12" trailing={footerLockup}>
            Based in Argentina / Working remotely
          </SectionLabel>
        </FadeUp>

        <div className="flex flex-wrap items-center gap-stack-md">
          <FadeUp delay={0.05} className="min-w-0 flex-[1_1_min(100%,300px)]">
            <p className="font-sans font-bold text-body1 text-off-white">
              Open to building products with teams that value craft, curiosity and clarity.
            </p>
          </FadeUp>

          <FadeUp delay={0.1} className="flex-[0_1_min(100%,380px)]">
            <ContactLinks theme="dark" />
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
