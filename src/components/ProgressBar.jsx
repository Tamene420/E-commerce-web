import React from 'react'

export default function ProgressBar({ step }){
  const steps = ['Shipping', 'Payment', 'Review']
  return (
    <div className="flex items-center gap-2 mb-6">
      {steps.map((label, i)=>{
        const active = i < step
        return (
          <div key={label} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full grid place-items-center border ${active? 'bg-sky-600 text-white border-sky-600':'bg-white dark:bg-neutral-900'}`}>{i+1}</div>
            <div className={`text-sm ${active? 'font-semibold':''}`}>{label}</div>
            {i<steps.length-1 && <div className={`w-10 h-[2px] ${active? 'bg-sky-600':'bg-neutral-300 dark:bg-neutral-700'}`}></div>}
          </div>
        )
      })}
    </div>
  )
}
