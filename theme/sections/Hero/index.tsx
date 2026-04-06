'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Button from '@/theme/components/ui/Button';
import Link from 'next/link';
import themeConfig from '@/theme/theme.config';
import EditableText from '@/theme/components/editor/inline/EditableText';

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

  useGSAP(() => {
    if (subtitleRef.current) {
      gsap.fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, delay: 0.3, duration: 0.8, ease: 'power3.out' }
      );
    }
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, delay: 0.5, duration: 0.8, ease: 'power3.out' }
      );
    }
    if (buttonsRef.current) {
      gsap.fromTo(
        buttonsRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, delay: 0.8, duration: 0.8, ease: 'power3.out' }
      );
    }
  }, { scope: containerRef }); // Guaranteed to trigger once on mount

  const height = themeConfig.hero?.height || '100vh';
  const overlayOpacity = themeConfig.hero?.overlay_opacity || 0.6;
  const overlayColor = `rgba(196, 114, 74, ${overlayOpacity})`;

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
      <motion.div
        className="absolute inset-0 z-0 will-change-transform"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          y
        }}
      />
      <div 
        className="absolute inset-0 z-10"
        style={{ backgroundColor: overlayColor }}
      />
      
      <div 
        className="relative z-20 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto w-full"
        style={{ gap: `${settings?.gap ?? 32}px` }}
      >
        {subtitle && (
          <EditableText
            as="p"
            sectionId={id}
            settingKey="subtitle"
            initialValue={subtitle}
            ref={subtitleRef}
            className="text-sm uppercase tracking-[0.3em] text-white/80 font-body mb-4 opacity-0"
          />
        )}
        
        <EditableText
          as="h1"
          sectionId={id}
          settingKey="title"
          initialValue={title}
          ref={titleRef}
          className="text-5xl md:text-7xl font-heading text-white font-bold leading-tight line-clamp-2 mb-8 opacity-0"
        />
        
        <div ref={buttonsRef} className="flex gap-4 opacity-0 flex-wrap justify-center">
          <Link href={ctaLink}>
            <Button variant="outline" className="border-white text-white hover:bg-white hover:text-black px-8 py-3 text-lg">
              <EditableText
                as="span"
                sectionId={id}
                settingKey="buttonText"
                initialValue={ctaText}
              />
            </Button>
          </Link>
          
          {ctaSecondaryLink && ctaSecondaryText && (
            <Link href={ctaSecondaryLink}>
              <Button variant="ghost" className="text-white hover:bg-white/10 px-8 py-3 text-lg">
                <EditableText
                  as="span"
                  sectionId={id}
                  settingKey="secondaryButtonText"
                  initialValue={ctaSecondaryText}
                />
              </Button>
            </Link>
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
