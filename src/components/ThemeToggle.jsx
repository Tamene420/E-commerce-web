import React from 'react'

export default function ThemeToggle(){
  const toggle = () => {
    const root = document.documentElement
    root.classList.toggle('dark')
    localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light')
  }
  React.useEffect(()=>{
    const saved = localStorage.getItem('theme')
    if(saved){
      document.documentElement.classList.toggle('dark', saved==='dark')
    }
  },[])
  return (
    <button onClick={toggle} className="rounded-md border px-2.5 py-1.5 text-sm hover:shadow-glow transition">
      Dark/Light
    </button>
  )
}
