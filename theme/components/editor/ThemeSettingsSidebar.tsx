'use client'

import React from 'react'
import { ChevronDown, Palette, Type, Maximize, Trash2 } from 'lucide-react'
import { useThemeStore } from '@/theme/stores/useThemeStore'
import ColorPicker from './settings/ColorPicker'
import FontSelect from './settings/FontSelect'
import { cn } from '@/lib/utils'

interface AccordionProps {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
  isOpen: boolean
  onToggle: () => void
}

function Accordion({ title, icon, children, isOpen, onToggle }: AccordionProps) {
  return (
    <div className="border-b border-gray-100 last:border-0 overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50/50 transition-colors group"
      >
        <div className="flex items-center gap-3">
          <span className={cn("text-gray-400 group-hover:text-primary transition-colors", isOpen && "text-primary")}>
            {icon}
          </span>
          <span className={cn("text-sm font-semibold tracking-wide", isOpen ? "text-gray-900" : "text-gray-600")}>
            {title}
          </span>
        </div>
        <ChevronDown className={cn("w-4 h-4 text-gray-400 transition-transform duration-300", isOpen && "rotate-180")} />
      </button>
      <div 
        className={cn(
          "grid transition-all duration-300 ease-in-out",
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-6 pt-2 space-y-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ThemeSettingsSidebar() {
  const { colors, typography, layout, updateColor, updateTypography, updateLayout } = useThemeStore()
  const [openSections, setOpenSections] = React.useState<string[]>(['colors'])

  const toggleSection = (id: string) => {
    setOpenSections(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    )
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white">
      <div className="px-6 py-4 border-b bg-gray-50/30 flex items-center justify-between shrink-0">
        <h2 className="font-heading font-semibold text-lg text-gray-900">Theme Settings</h2>
        <button className="p-1 px-2 text-[10px] uppercase font-bold tracking-widest text-gray-400 hover:text-gray-600 border border-gray-200 rounded hover:bg-white transition-all shadow-sm">
          Reset
        </button>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {/* Colors Accordion */}
        <Accordion 
          title="Colors" 
          icon={<Palette size={18} />} 
          isOpen={openSections.includes('colors')}
          onToggle={() => toggleSection('colors')}
        >
          <ColorPicker 
            label="Primary" 
            value={colors.primary} 
            onChange={(v) => updateColor('primary', v)} 
          />
          <ColorPicker 
            label="Secondary" 
            value={colors.secondary} 
            onChange={(v) => updateColor('secondary', v)} 
          />
          <ColorPicker 
            label="Background" 
            value={colors.background} 
            onChange={(v) => updateColor('background', v)} 
          />
          <ColorPicker 
            label="Surface" 
            value={colors.surface} 
            onChange={(v) => updateColor('surface', v)} 
          />
          <ColorPicker 
            label="Primary Text" 
            value={colors.text_primary} 
            onChange={(v) => updateColor('text_primary', v)} 
          />
        </Accordion>

        {/* Typography Accordion */}
        <Accordion 
          title="Typography" 
          icon={<Type size={18} />} 
          isOpen={openSections.includes('typography')}
          onToggle={() => toggleSection('typography')}
        >
          <FontSelect 
            label="Heading Font" 
            value={typography.font_heading} 
            onChange={(v) => updateTypography('font_heading', v)} 
            options={[
              { label: 'Playfair Display', value: 'Playfair Display' },
              { label: 'Roboto Serif', value: 'Roboto Serif' },
              { label: 'Lora', value: 'Lora' },
            ]}
          />
          <FontSelect 
            label="Body Font" 
            value={typography.font_body} 
            onChange={(v) => updateTypography('font_body', v)} 
            options={[
              { label: 'DM Sans', value: 'DM Sans' },
              { label: 'Inter', value: 'Inter' },
              { label: 'Outfit', value: 'Outfit' },
            ]}
          />
        </Accordion>

        {/* Layout Accordion */}
        <Accordion 
          title="Layout" 
          icon={<Maximize size={18} />} 
          isOpen={openSections.includes('layout')}
          onToggle={() => toggleSection('layout')}
        >
          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Border Radius (px)</label>
            <input 
              type="range" 
              min="0" 
              max="40" 
              step="1"
              value={parseInt(layout.border_radius)}
              onChange={(e) => updateLayout('border_radius', `${e.target.value}px`)}
              className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-mono">
              <span>0px</span>
              <span className="text-primary font-bold">{layout.border_radius}</span>
              <span>40px</span>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Container Max Width</label>
            <div className="flex items-center gap-2">
              <input 
                type="text" 
                value={layout.container_max_width}
                onChange={(e) => updateLayout('container_max_width', e.target.value)}
                className="flex-1 px-4 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all text-center font-mono"
              />
            </div>
          </div>
        </Accordion>
      </div>

      <div className="p-6 border-t bg-gray-50/30 flex flex-col gap-3 shrink-0">
        <button className="w-full flex items-center justify-center gap-2 py-3 bg-gray-900 text-white rounded-xl text-sm font-medium hover:bg-black transition-all shadow-lg active:scale-95">
          Apply to All Pages
        </button>
      </div>
    </div>
  )
}
