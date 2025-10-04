import React from 'react'
import { useParams } from 'react-router-dom'
import { fetchProduct, fetchRecommendations } from '../api/products'
import useCartStore from '../store/cartStore'
import RatingStars from '../components/RatingStars'

export default function ProductDetail(){
  const { id } = useParams()
  const [product, setProduct] = React.useState(null)
  const [recs, setRecs] = React.useState([])
  const [variant, setVariant] = React.useState({ size: 'M', color: 'Black' })
  const add = useCartStore(s=>s.add)

  React.useEffect(()=>{
    (async()=>{
      const p = await fetchProduct(id)
      setProduct(p)
      const r = await fetchRecommendations(4)
      setRecs(r)
    })()
  },[id])

  if(!product) return <div>Loading...</div>

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="space-y-3">
        <div className="aspect-square rounded-xl overflow-hidden zoom-container">
          <img src={product.images[0]} alt={product.title} className="w-full h-full object-cover" />
        </div>
        <div className="grid grid-cols-4 gap-2">
          {product.images.map((img, i)=> (
            <img key={i} src={img} alt={product.title} className="w-full h-24 object-cover rounded-lg border" />
          ))}
        </div>
      </div>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <RatingStars value={product.rating?.rate || 4} />
        <div className="text-3xl font-bold">${product.price}</div>
        <p className="opacity-80">{product.description}</p>
        <div className="flex gap-4">
          <div>
            <div className="text-sm mb-1">Size</div>
            <select value={variant.size} onChange={e=>setVariant(v=>({...v, size:e.target.value}))} className="rounded-md border p-2 bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100 dark:border-neutral-700">
              {product.variants.sizes.map(s=> <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <div className="text-sm mb-1">Color</div>
            <select value={variant.color} onChange={e=>setVariant(v=>({...v, color:e.target.value}))} className="rounded-md border p-2 bg-white text-neutral-900 dark:bg-neutral-900 dark:text-neutral-100 dark:border-neutral-700">
              {product.variants.colors.map(c=> <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
        <button onClick={()=>add(product, variant)} className="btn-ripple w-full rounded-md bg-sky-600 text-white py-3 text-lg hover:bg-sky-500">Add to Cart</button>
        <div>
          <h3 className="mt-8 mb-3 text-lg font-semibold">Recommended</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recs.map(r=> (
              <a key={r.id} href={`/product/${r.id}`} className="block border rounded-lg overflow-hidden hover:-translate-y-0.5 transition">
                <img src={r.image} alt={r.title} className="w-full h-36 object-cover" />
                <div className="p-2 text-sm line-clamp-2">{r.title}</div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
