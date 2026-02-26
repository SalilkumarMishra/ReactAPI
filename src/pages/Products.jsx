import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'

function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch('https://dummyjson.com/products?limit=20')
      if (!response.ok) throw new Error('Failed to fetch products')
      const data = await response.json()
      setProducts(data.products)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = products.filter(product =>
    product.title.toLowerCase().includes(search.toLowerCase()) ||
    product.category.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading products...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">Error: {error}</div>
      </div>
    )
  }

  return (
    <div className="container py-5">
      
      {/* Header */}
      <div className="mb-5 page-header products-header">
        <p className="text-uppercase small mb-2 text-products fw-semibold">Browse Collection</p>
        <h1 className="display-6 fw-semibold text-dark mb-2">Products</h1>
        <p className="text-secondary">Explore our curated selection of products.</p>
      </div>
      
      {/* Search */}
      <div className="row mb-4">
        <div className="col-md-5 col-lg-4">
          <input
            type="text"
            className="form-control border-0 bg-products py-2"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-auto d-flex align-items-center">
          <small className="text-products fw-semibold">{filteredProducts.length} items</small>
        </div>
      </div>

      {/* Products Grid */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {filteredProducts.map(product => (
          <div className="col" key={product.id}>
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-5">
          <p className="text-muted">No products found matching "{search}"</p>
        </div>
      )}
    </div>
  )
}

export default Products
