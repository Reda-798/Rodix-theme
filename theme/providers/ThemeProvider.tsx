import React, { useEffect } from 'react';
import { Playfair_Display, DM_Sans } from 'next/font/google';
import { useThemeStore } from '@/theme/stores/useThemeStore';
import { useEditorStore } from '@/theme/stores/useEditorStore';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
});

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { colors, layout } = useThemeStore();
  
  useEffect(() => {
    // Check if we are in editor mode (either in parent or iframe)
    const isEditor = typeof window !== 'undefined' && 
      (window.location.pathname.startsWith('/builder') || 
       new URLSearchParams(window.location.search).get('editor') === 'true');
    
    // Only hydrate Published Theme from LocalStorage if NOT in editor mode
    // In editor mode, useEditorStore handles its own persistence (drafts)
    if (!isEditor) {
      const savedTheme = localStorage.getItem('rodix-published-theme');
      if (savedTheme) {
        try {
          const { pages } = JSON.parse(savedTheme);
          if (pages) {
            useEditorStore.setState({ pages });
          }
        } catch (e) {
          console.error('Failed to parse published theme:', e);
        }
      }
    }
  }, []);

  const cssVars = `
    :root {
      --color-primary: ${colors.primary};
      --color-primary-hover: ${colors.primary_hover};
      --color-secondary: ${colors.secondary};
      --color-background: ${colors.background};
      --color-surface: ${colors.surface};
      --color-border: ${colors.border};
      --color-text-primary: ${colors.text_primary};
      --color-text-secondary: ${colors.text_secondary};
      --color-text-muted: ${colors.text_muted};
      --color-accent: ${colors.accent};
      --color-error: ${colors.error};
      --color-success: ${colors.success};
      
      --radius: ${layout.border_radius};
      --radius-sm: ${layout.border_radius_sm};
      --radius-lg: ${layout.border_radius_lg};
      --container-max-width: ${layout.container_max_width};
    }
  `;

  return (
    <div className={`${playfair.variable} ${dmSans.variable} flex flex-col min-h-screen`}>
      <style dangerouslySetInnerHTML={{ __html: cssVars }} />
      {children}
    </div>
  );
}
