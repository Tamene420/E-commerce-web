import React from 'react'

export default function AnimatedCheck(){
  return (
    <svg viewBox="0 0 52 52" className="w-16 h-16 text-emerald-500">
      <circle cx="26" cy="26" r="25" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-30" />
      <path d="M14 27 l8 8 l16 -16" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <animate attributeName="stroke-dasharray" from="0,100" to="100,0" dur="0.6s" fill="freeze" />
      </path>
    </svg>
  )
}
