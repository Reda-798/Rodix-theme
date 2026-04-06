import { ThemeConfig } from './types/theme.types';
import themeConfig from '../theme.json' assert { type: "json" };

export default themeConfig as ThemeConfig;

/**
 * Retrieves a specific color from the theme configuration
 * 
 * @param key The color key to retrieve
 * @returns The hex string for the specified theme color
 */
export function getThemeColor(key: keyof ThemeConfig['colors']): string {
  return (themeConfig as ThemeConfig).colors[key];
}

/**
 * Fetch an entire section of the theme configuration
 * 
 * @param section The section key to retrieve (e.g. 'layout', 'footer')
 * @returns The configuration object for the given section
 */
export function getThemeValue<K extends keyof ThemeConfig>(section: K): ThemeConfig[K] {
  return (themeConfig as ThemeConfig)[section];
}
