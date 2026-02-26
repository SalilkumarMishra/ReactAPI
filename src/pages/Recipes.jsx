import { useState, useEffect } from 'react'
import RecipeCard from '../components/RecipeCard'

function Recipes() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [searchTerm, setSearchTerm] = useState('chicken')

  useEffect(() => {
    fetchRecipes(searchTerm)
  }, [searchTerm])

  const fetchRecipes = async (query) => {
    try {
      setLoading(true)
      setError(null)
      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      )
      if (!response.ok) throw new Error('Failed to fetch recipes')
      const data = await response.json()
      setRecipes(data.meals || [])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.trim()) {
      setSearchTerm(search.trim())
    }
  }

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3 text-muted">Loading recipes...</p>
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
      <div className="mb-5 page-header recipes-header">
        <p className="text-uppercase small mb-2 text-recipes fw-semibold">Discover Flavors</p>
        <h1 className="display-6 fw-semibold text-dark mb-2">Recipes</h1>
        <p className="text-secondary">Find delicious recipes from around the world.</p>
      </div>
      
      {/* Search */}
      <form onSubmit={handleSearch} className="row mb-4 g-2">
        <div className="col-md-5 col-lg-4">
          <input
            type="text"
            className="form-control border-0 bg-recipes py-2"
            placeholder="Search recipes (e.g., chicken, pasta, beef)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-auto">
          <button type="submit" className="btn btn-recipes px-4 py-2">
            Search
          </button>
        </div>
        <div className="col-auto d-flex align-items-center">
          <small className="text-recipes fw-semibold">{recipes.length} recipes found</small>
        </div>
      </form>

      {/* Recipes Grid */}
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {recipes.map(recipe => (
          <div className="col" key={recipe.idMeal}>
            <RecipeCard recipe={recipe} />
          </div>
        ))}
      </div>

      {recipes.length === 0 && !loading && (
        <div className="text-center py-5">
          <p className="text-muted">No recipes found for "{searchTerm}"</p>
        </div>
      )}
    </div>
  )
}

export default Recipes
