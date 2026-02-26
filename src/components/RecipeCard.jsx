import { Link } from 'react-router-dom'

function RecipeCard({ recipe }) {
  return (
    <Link to={`/recipe/${recipe.idMeal}`} className="text-decoration-none">
      <div className="card h-100 bg-recipes" style={{ transition: 'transform 0.2s', cursor: 'pointer', borderLeft: '3px solid #10b981' }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
        <img 
          src={recipe.strMealThumb} 
          alt={recipe.strMeal} 
          className="card-img-top"
          style={{ height: '160px', objectFit: 'cover' }}
        />
        <div className="card-body p-3">
          <div className="d-flex gap-2 mb-2">
            <span className="badge badge-recipes">{recipe.strArea}</span>
            <span className="badge border text-muted" style={{ backgroundColor: 'transparent' }}>{recipe.strCategory}</span>
          </div>
          <h6 className="card-title text-dark mb-2">{recipe.strMeal}</h6>
          <p className="text-muted small mb-0" style={{ 
            overflow: 'hidden', 
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical'
          }}>
            {recipe.strInstructions?.substring(0, 80)}...
          </p>
        </div>
      </div>
    </Link>
  )
}

export default RecipeCard
