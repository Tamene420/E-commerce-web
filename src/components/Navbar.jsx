import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import useCartStore from '../store/cartStore'
import ThemeToggle from './ThemeToggle'
import axios from 'axios'
import { Search, ArrowLeft } from 'lucide-react'

export default function Navbar(){
  const navigate = useNavigate()
  const location = useLocation()
  const toggleCart = useCartStore(s=>s.toggle)
  const [q, setQ] = React.useState('')
  const [suggestions, setSuggestions] = React.useState([])

  const goBack = () => {
    if (window.history.length > 2) {
      navigate(-1)
    } else {
      navigate('/')
    }
  }

  const doSearch = () => {
    const query = q.trim()
    if (!query) return
    setSuggestions([])
    navigate(`/?q=${encodeURIComponent(query)}`)
  }

  React.useEffect(()=>{
    const id = setTimeout(async ()=>{
      if(q.length < 2){ setSuggestions([]); return }
      try{
        const { data } = await axios.get('https://fakestoreapi.com/products')
        const list = data.filter(p=> p.title.toLowerCase().includes(q.toLowerCase())).slice(0,5)
        setSuggestions(list)
      }catch{}
    }, 200)
    return ()=> clearTimeout(id)
  },[q])

  // Initialize input from URL ?q= param and keep in sync when location changes
  React.useEffect(()=>{
    const sp = new URLSearchParams(location.search)
    const current = (sp.get('q')||'')
    if(current !== q) setQ(current)
  },[location.search])

  // Live filtering: update URL as user types (debounced) to drive Home page filtering
  React.useEffect(()=>{
    const id = setTimeout(()=>{
      const query = q.trim()
      // Use replace to avoid spamming history while typing
      if(query){
        navigate(`/?q=${encodeURIComponent(query)}`, { replace: true })
      } else if(location.pathname === '/') {
        navigate('/', { replace: true })
      }
    }, 250)
    return ()=> clearTimeout(id)
  }, [q])

  return (
    <header className="sticky top-0 z-30 backdrop-blur border-b bg-white/70 dark:bg-neutral-950/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center gap-4">
        <button onClick={goBack} aria-label="Go back" className="rounded-md border p-2 hover:shadow-glow inline-flex">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <Link to="/" className="text-xl font-bold">WOW<span className="text-sky-600">Store</span></Link>
        <div className="flex-1 relative">
          <input
            value={q}
            onChange={e=>setQ(e.target.value)}
            onKeyDown={e=>{ if(e.key==='Enter') doSearch() }}
            placeholder="Search products..."
            className="w-full rounded-md border bg-transparent p-2 pl-3 pr-10"
          />
          <button aria-label="Search" onClick={doSearch} className="absolute right-1 top-1 bottom-1 my-auto px-2 rounded-md hover:bg-neutral-50 dark:hover:bg-neutral-800">
            <Search className="w-4 h-4" />
          </button>
          {suggestions.length>0 && (
            <div className="absolute left-0 right-0 mt-1 bg-white dark:bg-neutral-900 border rounded-md shadow">
              {suggestions.map(s=> (
                <button key={s.id} onClick={()=>{ setQ(''); setSuggestions([]); navigate(`/product/${s.id}`)}} className="w-full text-left px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-800">
                  {s.title}
                </button>
              ))}
            </div>
          )}
        </div>
        <nav className="flex items-center gap-2">
          <Link to="/account" className="rounded-md border px-2.5 py-1.5 text-sm">Account</Link>
          <ThemeToggle />
          <button onClick={toggleCart} className="rounded-md bg-sky-600 text-white px-3 py-2 hover:bg-sky-500">Cart</button>
        </nav>
      </div>
    </header>
  )
}
