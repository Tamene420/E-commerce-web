import axios from 'axios'

const BASE = 'https://fakestoreapi.com'

export async function fetchProducts() {
  const { data } = await axios.get(`${BASE}/products`)
  // Enhance with ratings (FakeStore has rating) and mock variants
  return data.map(p => ({
    ...p,
    variants: {
      sizes: ['XS','S','M','L','XL'],
      colors: ['Black','White','Blue','Red']
    },
    images: [p.image, p.image, p.image]
  }))
}

export async function fetchCategories() {
  const { data } = await axios.get(`${BASE}/products/categories`)
  return ['all', ...data]
}

export async function fetchProduct(id) {
  const { data } = await axios.get(`${BASE}/products/${id}`)
  return {
    ...data,
    variants: {
      sizes: ['XS','S','M','L','XL'],
      colors: ['Black','White','Blue','Red']
    },
    images: [data.image, data.image, data.image]
  }
}

export async function fetchRecommendations(limit = 4) {
  const prods = await fetchProducts()
  return prods.sort(() => 0.5 - Math.random()).slice(0, limit)
}
