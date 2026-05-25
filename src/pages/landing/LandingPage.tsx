import { CtaSection } from '../../domains/landing/components/CtaSection'
import { HeroSection } from '../../domains/landing/components/HeroSection'
import { TemplatePreviewSection } from '../../domains/landing/components/TemplatePreviewSection'
import { PageShell } from '../../shared/components/PageShell'

export function LandingPage() {
  return (
    <PageShell>
      <HeroSection />
      <TemplatePreviewSection />
      <CtaSection />
    </PageShell>
  )
}
