'use client'

import React, { useRef, useState } from 'react'
import { Upload, X, Image as ImageIcon } from 'lucide-react'

interface ImageInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function ImageInput({ label, value, onChange, placeholder }: ImageInputProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const objectUrl = URL.createObjectURL(file)
    onChange(objectUrl)
  }

  const handleRemove = () => {
    onChange('')
    if (inputRef.current) {
      inputRef.current.value = ''
    }
  }

  const handleBrowseClick = () => {
    inputRef.current?.click()
  }

  let isBase64 = value && (value.startsWith('data:image') || value.startsWith('blob:'))

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">
        {label}
      </label>
      
      <div className="flex flex-col gap-2">
         {/* Value Input and Browse Button */}
        <div className="flex gap-2">
          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder || "https://... or Browse ->"}
            className="flex-1 w-full px-2.5 py-1.5 text-xs bg-white border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-primary/10 focus:border-primary transition-all font-mono text-gray-600 truncate"
          />
          <button
            onClick={handleBrowseClick}
            className="px-3 py-1.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-gray-600 hover:bg-gray-100 transition-colors flex items-center gap-1.5"
            title="Browse from PC"
          >
            <Upload size={14} />
            Browse
          </button>
          
          <input 
            type="file" 
            ref={inputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>

        {/* Image Preview Block */}
        {value && (
          <div className="relative mt-2 p-2 bg-gray-50 rounded-xl border border-gray-100 group">
            <div className="relative h-24 w-full bg-white rounded-lg border border-gray-200 overflow-hidden flex items-center justify-center dashboard-pattern">
              <img 
                src={value} 
                alt="Preview" 
                className="max-h-full max-w-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'
                  e.currentTarget.parentElement?.classList.add('error-image')
                }}
              />
            </div>
            
            <button
              onClick={handleRemove}
              className="absolute -top-2 -right-2 w-6 h-6 bg-white border border-gray-200 rounded-full flex items-center justify-center text-red-400 hover:bg-red-50 hover:text-red-600 transition-all shadow-sm opacity-0 group-hover:opacity-100"
              title="Remove image"
            >
              <X size={12} />
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
