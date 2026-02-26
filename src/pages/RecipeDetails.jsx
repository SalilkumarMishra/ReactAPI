import { useParams, Link } from "react-router-dom"
import { useEffect, useState } from "react"

function RecipeDetails() {
  const { id } = useParams()
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true)
        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        )
        if (!response.ok) throw new Error('Failed to fetch recipe')
        const data = await response.json()
        if (data.meals && data.meals[0]) {
          setRecipe(data.meals[0])
        } else {
          throw new Error('Recipe not found')
        }
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchRecipe()
  }, [id])

  // Extract ingredients from recipe object
  const getIngredients = () => {
    const ingredients = []
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`]
      const measure = recipe[`strMeasure${i}`]
      if (ingredient && ingredient.trim()) {
        ingredients.push({ ingredient, measure: measure || '' })
      }
    }
    return ingredients
  }

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-dark" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading recipe...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger" role="alert">Error: {error}</div>
        <Link to="/recipes" className="text-dark">← Back to Recipes</Link>
      </div>
    )
  }

  return (
    <div className="container py-5">
      
      {/* Back Link */}
      <Link to="/recipes" className="text-recipes text-decoration-none d-inline-block mb-4 fw-semibold">
        ← Back to Recipes
      </Link>

      <div className="row">
        {/* Image */}
        <div className="col-lg-5 mb-4">
          <img 
            src={recipe.strMealThumb} 
            alt={recipe.strMeal} 
            className="img-fluid rounded"
            style={{ width: '100%' }}
          />
        </div>

        {/* Details */}
        <div className="col-lg-7">
          <div className="d-flex gap-2 mb-3">
            <span className="badge badge-recipes">{recipe.strArea}</span>
            <span className="badge border text-muted" style={{ backgroundColor: 'transparent' }}>{recipe.strCategory}</span>
          </div>
          
          <h1 className="display-6 fw-semibold text-dark mb-3">{recipe.strMeal}</h1>
          
          {recipe.strTags && (
            <p className="text-muted small mb-4">
              Tags: {recipe.strTags.split(',').join(', ')}
            </p>
          )}

          {/* Ingredients */}
          <div className="mb-4">
            <h5 className="fw-semibold text-dark mb-3">Ingredients</h5>
            <div className="row">
              {getIngredients().map((item, index) => (
                <div key={index} className="col-6 col-md-4 mb-2">
                  <div className="bg-light rounded p-2 small">
                    <span className="text-dark">{item.ingredient}</span>
                    {item.measure && (
                      <span className="text-muted"> — {item.measure.trim()}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* YouTube Link */}
          {recipe.strYoutube && (
            <a 
              href={recipe.strYoutube} 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-outline-dark mb-4"
            >
              Watch on YouTube
            </a>
          )}
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-4 pt-4 border-top">
        <h5 className="fw-semibold text-dark mb-3">Instructions</h5>
        <div className="text-secondary" style={{ lineHeight: '1.8' }}>
          {recipe.strInstructions.split('\n').map((paragraph, index) => (
            paragraph.trim() && <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

    </div>
  )
}

export default RecipeDetails
