import React from 'react';
import EditableText from '@/theme/components/editor/inline/EditableText';

interface TrustBadgesProps {
  id?: string;
  settings?: any;
}

export default function TrustBadges({ id = 'trust-badges', settings }: TrustBadgesProps) {
  const padding = settings?.padding || { top: 60, right: 20, bottom: 60, left: 20 };

  const badges = [
    {
      icon: '🌿',
      titleKey: 'badge1Title',
      subtitleKey: 'badge1Subtitle',
      defaultTitle: 'Ingrédients Naturels',
      defaultSubtitle: '100% formulés sans parabènes',
    },
    {
      icon: '🚚',
      titleKey: 'badge2Title',
      subtitleKey: 'badge2Subtitle',
      defaultTitle: 'Livraison Gratuite',
      defaultSubtitle: "Dès 300 MAD d'achat",
    },
    {
      icon: '📦',
      titleKey: 'badge3Title',
      subtitleKey: 'badge3Subtitle',
      defaultTitle: 'Emballage Éco',
      defaultSubtitle: 'Engagés pour la planète',
    },
    {
      icon: '⭐',
      titleKey: 'badge4Title',
      subtitleKey: 'badge4Subtitle',
      defaultTitle: '4,9/5 Avis Clients',
      defaultSubtitle: 'Plus de 2000 avis vérifiés',
    },
  ];

  return (
    <section 
      id={id}
      className="bg-[var(--color-surface)] border-y border-[var(--color-border)] overflow-hidden"
      style={{
        paddingTop: `${padding.top}px`,
        paddingBottom: `${padding.bottom}px`,
        paddingLeft: `${padding.left}px`,
        paddingRight: `${padding.right}px`
      }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div 
          className="flex flex-wrap md:flex-row justify-center md:justify-around items-start"
          style={{ gap: `${settings?.gap ?? 32}px` }}
        >
          {badges.map((badge, idx) => (
            <div key={idx} className="flex flex-col items-center text-center p-6 w-full sm:w-[45%] md:w-[22%]">
              <span className="text-[40px] mb-4 block leading-none">{badge.icon}</span>
              <EditableText
                as="h3"
                sectionId={id}
                settingKey={badge.titleKey}
                initialValue={settings?.[badge.titleKey] || badge.defaultTitle}
                className="font-semibold text-[var(--color-text-primary)] mb-1 text-lg"
              />
              <EditableText
                as="p"
                sectionId={id}
                settingKey={badge.subtitleKey}
                initialValue={settings?.[badge.subtitleKey] || badge.defaultSubtitle}
                className="text-sm text-[var(--color-text-muted)] mt-1"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
