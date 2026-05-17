'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Button, { buttonVariants } from '@/theme/components/ui/Button';
import Link from 'next/link';
import themeConfig from '@/theme/theme.config';
import EditableText from '@/theme/components/editor/inline/EditableText';
import { useIframeModeStore } from '@/theme/stores/iframeModeStore';
import { cn } from '@/lib/utils';

interface HeroProps {
  id?: string;
  settings?: any;
  title: string;
  subtitle?: string;
  backgroundImage: string;
  ctaText: string;
  ctaLink: string;
  ctaSecondaryText?: string;
  ctaSecondaryLink?: string;
}

export default function Hero({
  id = 'hero',
  settings,
  title,
  subtitle,
  backgroundImage,
  ctaText,
  ctaLink,
  ctaSecondaryText,
  ctaSecondaryLink,
}: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], ['0%', '30%']);
  const { isEditorMode, viewMode } = useIframeModeStore();
  const isEditable = isEditorMode && viewMode === 'edit';

  useGSAP(() => {
    gsap.fromTo(
      [subtitleRef.current, titleRef.current, buttonsRef.current, '.hero-dynamic-field'],
      { y: 30, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        stagger: 0.15, 
        duration: 1, 
        ease: 'power4.out',
        delay: 0.3
      }
    );
  }, { scope: containerRef });

  const height = themeConfig.hero?.height || '100vh';
  const overlayOpacity = (settings?.overlayOpacity ?? 40) / 100;
  const overlayColor = settings?.overlayColor || '#C4724A';

  const padding = settings?.padding || { top: 0, right: 0, bottom: 0, left: 0 }

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden flex items-center justify-center flex-col"
      style={{ 
        height,
        paddingTop: `${padding.top}px`,
        paddingBottom: `${padding.bottom}px`,
        paddingLeft: `${padding.left}px`,
        paddingRight: `${padding.right}px`
      }}
    >
      {/* ═══ Background Layers (z-0) — Responsive Desktop / Mobile ═══ */}
      {(() => {
        const dType = settings?.desktopMediaType || 'image'
        const dUrl = settings?.desktopMediaUrl || settings?.backgroundImage || backgroundImage
        const mType = settings?.mobileMediaType || 'image'
        const mUrl = settings?.mobileMediaUrl || ''

        // Fallback: if mobile has no media, reuse desktop; if desktop has no media, reuse mobile
        const effectiveDesktopUrl = dUrl || mUrl || backgroundImage
        const effectiveMobileUrl = mUrl || dUrl || backgroundImage
        const effectiveDesktopType = dUrl ? dType : (mUrl ? mType : 'image')
        const effectiveMobileType = mUrl ? mType : (dUrl ? dType : 'image')

        return (
          <>
            {/* Desktop background — hidden below md */}
            {effectiveDesktopType === 'video' && effectiveDesktopUrl ? (
              <video
                key={`desktop-${effectiveDesktopUrl}`}
                className="absolute inset-0 z-0 w-full h-full object-cover will-change-transform hidden md:block"
                src={effectiveDesktopUrl}
                autoPlay loop muted playsInline
              />
            ) : (
              <motion.div
                className="absolute inset-0 z-0 will-change-transform hidden md:block"
                style={{
                  backgroundImage: `url(${effectiveDesktopUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  y
                }}
              />
            )}

            {/* Mobile background — visible below md, hidden on md+ */}
            {effectiveMobileType === 'video' && effectiveMobileUrl ? (
              <video
                key={`mobile-${effectiveMobileUrl}`}
                className="absolute inset-0 z-0 w-full h-full object-cover will-change-transform block md:hidden"
                src={effectiveMobileUrl}
                autoPlay loop muted playsInline
              />
            ) : (
              <div
                className="absolute inset-0 z-0 will-change-transform block md:hidden"
                style={{
                  backgroundImage: `url(${effectiveMobileUrl})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            )}
          </>
        )
      })()}

      {/* ═══ Overlay (z-10) — always semi-transparent so media shows through ═══ */}
      <div 
        className="absolute inset-0 z-10"
        style={{ backgroundColor: overlayColor, opacity: overlayOpacity }}
      />
      
      <div 
        className="relative z-20 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto w-full"
        style={{ gap: `${settings?.gap ?? 32}px` }}
      >
        {subtitle && (
          <div
            style={{
              transform: `translate(${settings?.subtitle_offset_x || 0}px, ${settings?.subtitle_offset_y || 0}px)`,
            }}
            className="z-30 w-full"
          >
            <EditableText
              as="p"
              sectionId={id}
              settingKey="subtitle"
              initialValue={subtitle}
              ref={subtitleRef}
              className="text-sm uppercase tracking-[0.3em] font-body mb-4 opacity-0"
              style={{ 
                color: settings?.subtitleColor || 'rgba(255,255,255,0.8)',
                fontSize: settings?.subtitle_font_size ? `${settings.subtitle_font_size}px` : undefined,
                fontWeight: settings?.subtitle_weight || 'normal',
                fontStyle: settings?.subtitle_style || 'normal',
                textDecoration: settings?.subtitle_decoration || 'none',
                textAlign: settings?.subtitle_align as React.CSSProperties['textAlign'] || 'left',
              }}
            />
            {/* Subtitle Anchored Fields */}
            {(settings?.custom_fields || []).filter((f: any) => f.anchor === 'subtitle').map((field: any) => (
              <div
                key={field.id}
                style={{
                  transform: `translate(${field.offset_x || 0}px, ${field.offset_y || 0}px)`,
                }}
                className="z-30 hero-dynamic-field"
              >
            <EditableText
              as="p"
              sectionId={id}
              settingKey={`custom_field::${field.id}`}
              initialValue={field.value}
              className=""
              style={{ 
                color: field.color || 'white',
                fontSize: field.font_size ? `${field.font_size}px` : '16px'
              }}
            />
              </div>
            ))}
          </div>
        )}
        
        <div
          style={{
            transform: `translate(${settings?.title_offset_x || 0}px, ${settings?.title_offset_y || 0}px)`,
          }}
          className="z-30 w-full"
        >
          <EditableText
            as="h1"
            sectionId={id}
            settingKey="title"
            initialValue={title}
            ref={titleRef}
            className="text-5xl md:text-7xl font-heading font-bold leading-tight line-clamp-2 mb-8 opacity-0"
            style={{ 
              color: settings?.titleColor || '#ffffff',
              fontSize: settings?.title_font_size ? `${settings.title_font_size}px` : undefined,
              fontWeight: settings?.title_weight || 'inherit',
              fontStyle: settings?.title_style || 'normal',
              textDecoration: settings?.title_decoration || 'none',
              textAlign: settings?.title_align as React.CSSProperties['textAlign'] || 'center',
            }}
          />
          {/* Title Anchored Fields */}
          {(settings?.custom_fields || []).filter((f: any) => f.anchor === 'title').map((field: any) => (
            <div
              key={field.id}
              style={{
                transform: `translate(${field.offset_x || 0}px, ${field.offset_y || 0}px)`,
              }}
              className="z-30 hero-dynamic-field"
            >
              <EditableText
                as="p"
                sectionId={id}
                settingKey={`custom_field::${field.id}`}
                initialValue={field.value}
                className=""
                style={{ 
                  color: field.color || 'white',
                  fontSize: field.font_size ? `${field.font_size}px` : '16px',
                  fontWeight: field.weight || 'normal',
                  fontStyle: field.style || 'normal',
                  textDecoration: field.decoration || 'none',
                  textAlign: field.align as React.CSSProperties['textAlign'] || 'left',
                }}
              />
            </div>
          ))}
        </div>

        {(settings?.description || (isEditorMode && !settings?.description)) && (
          <div
            style={{
              transform: `translate(${settings?.description_offset_x || 0}px, ${settings?.description_offset_y || 0}px)`,
            }}
            className="z-30 hero-dynamic-field w-full"
          >
            <EditableText
              as="p"
              sectionId={id}
              settingKey="description"
              initialValue={settings.description || "Add a hero description here..."}
              className="text-lg text-white/90 font-body max-w-2xl mb-8 opacity-0 mx-auto"
              style={{ 
                color: settings?.descriptionColor || 'rgba(255,255,255,0.9)',
                fontSize: settings?.description_font_size ? `${settings.description_font_size}px` : undefined,
                fontWeight: settings?.description_weight || 'normal',
                fontStyle: settings?.description_style || 'normal',
                textDecoration: settings?.description_decoration || 'none',
                textAlign: settings?.description_align as React.CSSProperties['textAlign'] || 'center',
              }}
            />
            {/* Description Anchored Fields */}
            {(settings?.custom_fields || []).filter((f: any) => f.anchor === 'description').map((field: any) => (
              <div
                key={field.id}
                style={{
                  transform: `translate(${field.offset_x || 0}px, ${field.offset_y || 0}px)`,
                }}
                className="z-30 hero-dynamic-field"
              >
                <EditableText
                  as="p"
                  sectionId={id}
                  settingKey={`custom_field::${field.id}`}
                  initialValue={field.value}
                  className=""
                  style={{ 
                    color: field.color || 'white',
                    fontSize: field.font_size ? `${field.font_size}px` : '16px',
                    fontWeight: field.weight || 'normal',
                    fontStyle: field.style || 'normal',
                    textDecoration: field.decoration || 'none',
                    textAlign: field.align as React.CSSProperties['textAlign'] || 'left',
                  }}
                />
              </div>
            ))}
          </div>
        )}

        {/* General Custom Fields */}
        {(settings?.custom_fields || []).filter((f: any) => f.anchor === 'general' || !f.anchor).map((field: any, idx: number) => (
          <div
            key={field.id || idx}
            style={{
              transform: `translate(${field.offset_x || 0}px, ${field.offset_y || 0}px)`,
            }}
            className="z-30 hero-dynamic-field"
          >
            <EditableText
              as="p"
              sectionId={id}
              settingKey={`custom_field::${field.id}`}
              initialValue={field.value}
              className=""
              style={{ 
                color: field.color || 'white',
                fontSize: field.font_size ? `${field.font_size}px` : '16px',
                fontWeight: field.weight || 'normal',
                fontStyle: field.style || 'normal',
                textDecoration: field.decoration || 'none',
                textAlign: field.align as React.CSSProperties['textAlign'] || 'left',
              }}
            />
          </div>
        ))}
        
        <div 
          ref={buttonsRef} 
          className="flex gap-4 opacity-0 flex-wrap justify-center items-center z-30"
          style={{
            transform: `translate(${settings?.buttonText_offset_x || 0}px, ${settings?.buttonText_offset_y || 0}px)`,
          }}
        >
          {isEditable ? (
            <div 
              className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), "px-8 py-3 text-lg transition-all")}
              style={{
                backgroundColor: settings?.buttonColor || 'transparent',
                color: settings?.buttonTextColor || '#ffffff',
                borderColor: settings?.buttonColor || '#ffffff',
                fontSize: settings?.buttonText_font_size ? `${settings.buttonText_font_size}px` : undefined,
                fontWeight: settings?.buttonText_weight || 'normal',
                fontStyle: settings?.buttonText_style || 'normal',
                textDecoration: settings?.buttonText_decoration || 'none',
              }}
            >
               <EditableText
                  as="span"
                  sectionId={id}
                  settingKey="buttonText"
                  initialValue={ctaText}
                />
            </div>
          ) : (
            <Link href={ctaLink}>
              <Button 
                variant="outline" 
                className="px-8 py-3 text-lg transition-all"
                style={{
                  backgroundColor: settings?.buttonColor || 'transparent',
                  color: settings?.buttonTextColor || '#ffffff',
                  borderColor: settings?.buttonColor || '#ffffff',
                  fontSize: settings?.buttonText_font_size ? `${settings.buttonText_font_size}px` : undefined,
                  fontWeight: settings?.buttonText_weight || 'normal',
                  fontStyle: settings?.buttonText_style || 'normal',
                  textDecoration: settings?.buttonText_decoration || 'none',
                }}
              >
                <EditableText
                  as="span"
                  sectionId={id}
                  settingKey="buttonText"
                  initialValue={ctaText}
                />
              </Button>
            </Link>
          )}
          
          {settings?.showSecondaryButton && (
            isEditable ? (
              <div 
                className={cn(buttonVariants({ variant: 'ghost', size: 'lg' }), "px-8 py-3 text-lg transition-all")}
                style={{
                  backgroundColor: settings?.secondaryButtonColor || 'transparent',
                  color: settings?.secondaryButtonTextColor || '#ffffff',
                  fontSize: settings?.secondaryButtonText_font_size ? `${settings.secondaryButtonText_font_size}px` : undefined,
                  fontWeight: settings?.secondaryButtonText_weight || 'normal',
                  fontStyle: settings?.secondaryButtonText_style || 'normal',
                  textDecoration: settings?.secondaryButtonText_decoration || 'none',
                }}
              >
                 <EditableText
                    as="span"
                    sectionId={id}
                    settingKey="secondaryButtonText"
                    initialValue={settings.secondaryButtonText || 'Secondary Action'}
                  />
              </div>
            ) : (
              <Link href={settings.secondaryButtonLink || '#'}>
                <Button 
                  variant="ghost" 
                  className="px-8 py-3 text-lg transition-all"
                  style={{
                    backgroundColor: settings?.secondaryButtonColor || 'transparent',
                    color: settings?.secondaryButtonTextColor || '#ffffff',
                    fontSize: settings?.secondaryButtonText_font_size ? `${settings.secondaryButtonText_font_size}px` : undefined,
                    fontWeight: settings?.secondaryButtonText_weight || 'normal',
                    fontStyle: settings?.secondaryButtonText_style || 'normal',
                    textDecoration: settings?.secondaryButtonText_decoration || 'none',
                  }}
                >
                  <EditableText
                    as="span"
                    sectionId={id}
                    settingKey="secondaryButtonText"
                    initialValue={settings.secondaryButtonText || 'Secondary Action'}
                  />
                </Button>
              </Link>
            )
          )}
        </div>
      </div>

      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 8, 0] }} 
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <svg 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="white" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="opacity-70 mx-auto"
        >
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <polyline points="19 12 12 19 5 12"></polyline>
        </svg>
      </motion.div>
    </section>
  );
}
