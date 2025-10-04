import React from 'react'

export default function FiltersSidebar({ categories, selected, onChange, price, onPriceChange, rating, onRatingChange }){
  return (
    <aside className="space-y-6">
      <div>
        <h4 className="font-semibold mb-2">Category</h4>
        <div className="flex flex-wrap gap-2">
          {categories.map(c => (
            <button key={c} onClick={()=>onChange(c)} className={`px-3 py-1.5 rounded-full border text-sm ${selected===c? 'bg-sky-600 text-white border-sky-600':'hover:bg-neutral-50 dark:hover:bg-neutral-800'}`}>{c}</button>
          ))}
        </div>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Price</h4>
        <input type="range" min="0" max="1000" step="10" value={price} onChange={e=>onPriceChange(Number(e.target.value))} className="w-full" />
        <div className="text-sm mt-1">Up to ${price}</div>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Rating</h4>
        <select value={rating} onChange={e=>onRatingChange(Number(e.target.value))} className="w-full rounded-md border bg-white text-neutral-900 p-2 dark:bg-neutral-900 dark:text-neutral-100 dark:border-neutral-700">
          {[0,1,2,3,4].map(r=> <option key={r} value={r}>{r}+ stars</option>)}
        </select>
      </div>
    </aside>
  )
}
