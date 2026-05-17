'use client'

import React from 'react'

interface RangeInputProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  suffix?: string
}

export default function RangeInput({ label, value, min, max, step = 1, onChange, suffix = 'px' }: RangeInputProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{label}</label>
        <div className="flex items-center gap-1 bg-gray-50 px-2 py-0.5 rounded border border-gray-100">
          <input 
            type="number" 
            value={value}
            min={min}
            max={max}
            onChange={(e) => onChange(parseInt(e.target.value) || min)}
            className="w-8 text-[10px] font-mono bg-transparent border-none focus:ring-0 outline-none text-right appearance-none text-gray-600"
          />
          <span className="text-[10px] text-gray-400 font-mono">{suffix}</span>
        </div>
      </div>
      <div className="relative group flex items-center">
        <input 
          type="range" 
          min={min} 
          max={max} 
          step={step}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:bg-gray-200 transition-all"
        />
      </div>
    </div>
  )
}
