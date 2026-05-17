import themeConfig from '@/theme/theme.config'
import Link from 'next/link'
import NewsletterInline from './NewsletterInline'
import EditableText from '@/theme/components/editor/inline/EditableText'
import CustomFieldsRenderer from '@/theme/components/editor/inline/CustomFieldsRenderer'

interface FooterProps {
  id?: string;
  settings?: any;
}

export default function Footer({ id = 'footer', settings }: FooterProps) {
  const { footer } = themeConfig
  const padding = settings?.padding || { top: 64, right: 20, bottom: 64, left: 20 }

  const description = settings?.description || "Votre destination pour un style naturel et chaleureux. Découvrez l'exclusivité."
  const col1Title = settings?.col1Title || 'Liens Rapides'
  const col2Title = settings?.col2Title || 'Service Client'
  const col3Title = settings?.col3Title || 'Newsletter'
  const newsletterSubtext = settings?.newsletterSubtext || 'Inscrivez-vous pour recevoir des offres exclusives et les dernières nouveautés.'
  const copyright = settings?.copyright || '© 2025 RODIX. Tous droits réservés.'

  return (
    <footer className="relative bg-[var(--color-surface)] py-16">
      <div className="container-theme">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Col 1 */}
          <div className="flex flex-col space-y-4">
            <h2 className="font-heading text-2xl text-[var(--color-text-primary)] tracking-wide">
              RODIX
            </h2>
            <EditableText
              as="p"
              sectionId={id}
              settingKey="description"
              initialValue={description}
              className="text-[var(--color-text-muted)] text-sm leading-relaxed"
            />
            {(settings?.showSocial ?? footer.show_social) && (
              <div className="flex gap-4 pt-2">
                <a href="#" aria-label="Instagram" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="#" aria-label="Facebook" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="#" aria-label="TikTok" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>
                </a>
              </div>
            )}
          </div>

          {/* Col 2 */}
          <div className="flex flex-col space-y-4">
            <EditableText
              as="h3"
              sectionId={id}
              settingKey="col1Title"
              initialValue={col1Title}
              className="font-heading text-lg text-[var(--color-text-primary)]"
            />
            <ul className="space-y-3">
              <li><Link href="/" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors text-sm">Home</Link></li>
              <li><Link href="/collections" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors text-sm">Collections</Link></li>
              <li><Link href="/about" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors text-sm">À propos</Link></li>
              <li><Link href="/contact" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col space-y-4">
            <EditableText
              as="h3"
              sectionId={id}
              settingKey="col2Title"
              initialValue={col2Title}
              className="font-heading text-lg text-[var(--color-text-primary)]"
            />
            <ul className="space-y-3">
              <li><Link href="/faq" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors text-sm">FAQ</Link></li>
              <li><Link href="/returns" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors text-sm">Retours</Link></li>
              <li><Link href="/shipping" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors text-sm">Livraison</Link></li>
              <li><Link href="/track" className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors text-sm">Suivre ma commande</Link></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="flex flex-col space-y-4">
            <EditableText
              as="h3"
              sectionId={id}
              settingKey="col3Title"
              initialValue={col3Title}
              className="font-heading text-lg text-[var(--color-text-primary)]"
            />
            <EditableText
              as="p"
              sectionId={id}
              settingKey="newsletterSubtext"
              initialValue={newsletterSubtext}
              className="text-[var(--color-text-muted)] text-sm"
            />
            <NewsletterInline sectionId={id} settings={settings} />
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-[var(--color-border)] flex flex-col md:flex-row items-center justify-between gap-4">
          <EditableText
            as="p"
            sectionId={id}
            settingKey="copyright"
            initialValue={copyright}
            className="text-[var(--color-text-muted)] text-sm"
          />
          {(settings?.showPaymentIcons ?? footer.show_payment_icons) && (
            <div className="flex gap-3 text-[var(--color-text-muted)] text-xs font-medium uppercase">
              <span className="px-2 py-1 border border-[var(--color-border)] rounded-sm">Visa</span>
              <span className="px-2 py-1 border border-[var(--color-border)] rounded-sm">Mastercard</span>
              <span className="px-2 py-1 border border-[var(--color-border)] rounded-sm">PayPal</span>
            </div>
          )}
        </div>
      </div>

      {/* Universal Custom Fields */}
      <CustomFieldsRenderer sectionId={id} fields={settings?.custom_fields} />
    </footer>
  )
}
