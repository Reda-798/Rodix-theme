'use client'

import React from 'react'

interface TextInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  isFocused?: boolean
}

export default function TextInput({ label, value, onChange, placeholder, isFocused }: TextInputProps) {
  const baseClass = "w-full px-3 py-2 text-sm border rounded-lg outline-none transition-all placeholder:text-gray-300"
  let combinedClass = `${baseClass} border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary`
  
  if (isFocused) {
    combinedClass = `${baseClass} border-blue-500 ring-2 ring-blue-600 bg-blue-50`
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">{label}</label>
      <input 
        type="text" 
        value={value || ''} 
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={combinedClass}
      />
    </div>
  )
}
