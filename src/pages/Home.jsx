import React from 'react'
import { fetchProducts, fetchCategories } from '../api/products'
import ProductCard from '../components/ProductCard'
import QuickViewModal from '../components/QuickViewModal'
import FiltersSidebar from '../components/FiltersSidebar'
import { useSearchParams } from 'react-router-dom'

export default function Home(){
  const [products, setProducts] = React.useState([])
  const [filtered, setFiltered] = React.useState([])
  const [categories, setCategories] = React.useState(['all'])
  const [cat, setCat] = React.useState('all')
  const [price, setPrice] = React.useState(1000)
  const [rating, setRating] = React.useState(0)
  const [quick, setQuick] = React.useState(null)
  const [params] = useSearchParams()

  React.useEffect(()=>{
    (async ()=>{
      const [prods, cats] = await Promise.all([fetchProducts(), fetchCategories()])
      setProducts(prods)
      setCategories(cats)
    })()
  },[])

  React.useEffect(()=>{
    let list = [...products]
    if(cat !== 'all') list = list.filter(p=> p.category===cat)
    list = list.filter(p=> p.price <= price)
    list = list.filter(p=> (p.rating?.rate||4) >= rating)
    const q = (params.get('q')||'').toLowerCase().trim()
    if(q){
      list = list.filter(p=> p.title.toLowerCase().includes(q))
    }
    setFiltered(list)
  },[products, cat, price, rating, params])

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-1">
        <FiltersSidebar categories={categories} selected={cat} onChange={setCat} price={price} onPriceChange={setPrice} rating={rating} onRatingChange={setRating} />
      </div>
      <div className="lg:col-span-3">
        {filtered.length===0 ? (
          <div className="opacity-70">No products match your filters.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map(p=> <ProductCard key={p.id} product={p} onQuickView={setQuick} />)}
          </div>
        )}
      </div>
      <QuickViewModal open={!!quick} product={quick} onClose={()=>setQuick(null)} />
    </div>
  )
}
