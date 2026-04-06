'use client'

import React from 'react'
import { Link2 } from 'lucide-react'

interface SpacingValue {
  top: number
  right: number
  bottom: number
  left: number
}

interface SpacingControlProps {
  label: string
  value: SpacingValue
  onChange: (value: SpacingValue) => void
}

export default function SpacingControl({ label, value, onChange }: SpacingControlProps) {
  const handleChange = (side: keyof SpacingValue, val: string) => {
    const numValue = parseInt(val) || 0
    onChange({
      ...value,
      [side]: numValue
    })
  }

  const InputField = ({ side, label }: { side: keyof SpacingValue, label: string }) => (
    <div className="flex flex-col items-center gap-1">
      <div className="relative group">
        <input 
          type="number" 
          value={value[side]} 
          onChange={(e) => handleChange(side, e.target.value)}
          className="w-14 px-2 py-1.5 text-center text-xs border border-gray-200 rounded-md outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        />
        <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[8px] text-gray-400 font-bold uppercase pointer-events-none group-focus-within:text-primary/50 transition-colors">
          px
        </span>
      </div>
      <span className="text-[9px] uppercase font-bold text-gray-400 tracking-wider">
        {label}
      </span>
    </div>
  )

  return (
    <div className="flex flex-col gap-3">
      <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">
        {label}
      </label>
      
      <div className="grid grid-cols-3 gap-2 items-center justify-items-center bg-gray-50/50 p-4 rounded-xl border border-gray-100">
        {/* Top */}
        <div className="col-start-2">
          <InputField side="top" label="Top" />
        </div>

        {/* Middle Row */}
        <div className="col-start-1 row-start-2">
          <InputField side="left" label="Left" />
        </div>
        
        <div className="col-start-2 row-start-2 text-gray-300">
          <Link2 size={16} className="opacity-50" />
        </div>

        <div className="col-start-3 row-start-2">
          <InputField side="right" label="Right" />
        </div>

        {/* Bottom */}
        <div className="col-start-2 row-start-3">
          <InputField side="bottom" label="Bottom" />
        </div>
      </div>
    </div>
  )
}
