import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'

function ProductDetails() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      const response = await fetch(`https://dummyjson.com/products/${id}`)
      if (!response.ok) throw new Error('Product not found')
      const data = await response.json()
      setProduct(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading product details...</p>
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

  if (!product) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning" role="alert">Product not found</div>
      </div>
    )
  }

  return (
    <div className="container py-5">
      
      {/* Back Link */}
      <div className="mb-4">
        <Link to="/products" className="text-decoration-none text-products fw-semibold small">
          ← Back to Products
        </Link>
      </div>
      
      {/* Product Details */}
      <div className="row g-5">
        <div className="col-md-5">
          <img 
            src={product.thumbnail} 
            alt={product.title} 
            className="img-fluid rounded"
            style={{ width: '100%', objectFit: 'cover' }}
          />
          
          {/* More Images */}
          {product.images && product.images.length > 1 && (
            <div className="row row-cols-4 g-2 mt-3">
              {product.images.slice(0, 4).map((img, index) => (
                <div className="col" key={index}>
                  <img 
                    src={img} 
                    alt={`${product.title} ${index + 1}`}
                    className="img-fluid rounded"
                    style={{ height: '60px', width: '100%', objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
        
        <div className="col-md-7">
          <p className="text-uppercase text-muted small mb-2">{product.category}</p>
          <h1 className="display-6 fw-semibold text-dark mb-3">{product.title}</h1>
          
          <div className="d-flex align-items-center gap-3 mb-4">
            <span className="fs-4 fw-bold text-dark">₹{product.price}</span>
            <span className="text-muted small">|</span>
            <span className="text-muted small">⭐ {product.rating}</span>
            <span className="text-muted small">|</span>
            <span className="text-muted small">{product.stock} in stock</span>
          </div>
          
          <p className="text-secondary mb-4" style={{ lineHeight: '1.8' }}>
            {product.description}
          </p>
          
          <div className="d-flex gap-2">
            <span className="badge bg-light text-dark">{product.brand}</span>
            <span className="badge bg-light text-dark">{product.category}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails
