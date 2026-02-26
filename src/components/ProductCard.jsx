import { useNavigate } from 'react-router-dom'

function ProductCard({ product }) {
  const navigate = useNavigate()

  const handleClick = () => {
    navigate(`/products/${product.id}`)
  }

  return (
    <div className="card h-100 bg-products" onClick={handleClick} style={{ cursor: 'pointer', borderLeft: '3px solid #f59e0b' }}>
      <img 
        src={product.thumbnail} 
        alt={product.title} 
        className="card-img-top"
        style={{ height: '180px', objectFit: 'cover' }}
      />
      <div className="card-body p-3">
        <p className="text-products small mb-1 fw-semibold">{product.category}</p>
        <h6 className="card-title text-dark mb-2 text-truncate">{product.title}</h6>
        <p className="text-dark fw-bold mb-0">₹{product.price}</p>
      </div>
    </div>
  )
}

export default ProductCard
