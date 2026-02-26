import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="container py-5">

      {/* Hero Section */}
      <div className="text-center mb-5 pb-4">
        <p className="text-uppercase text-muted small tracking-wide mb-2">React + REST APIs</p>
        <h1 className="display-5 fw-semibold text-dark mb-3">
          React API Project
        </h1>
        <p className="lead text-secondary mx-auto" style={{ maxWidth: '600px' }}>
          A modern single-page application built with React, featuring real-time data from multiple REST APIs.
        </p>
      </div>

      {/* Navigation Cards */}
      <div className="row g-4 mb-5">
        <div className="col-sm-6 col-lg-3">
          <Link to="/products" className="text-decoration-none">
            <div className="card h-100 text-center py-4 bg-products" style={{ borderLeft: '4px solid #f59e0b' }}>
              <div className="card-body">
                <div className="mb-3 text-products fs-4 fw-bold">01</div>
                <h6 className="text-dark mb-1">Products</h6>
                <small className="text-muted">Browse catalog</small>
              </div>
            </div>
          </Link>
        </div>
        <div className="col-sm-6 col-lg-3">
          <Link to="/weather" className="text-decoration-none">
            <div className="card h-100 text-center py-4 bg-weather" style={{ borderLeft: '4px solid #0ea5e9' }}>
              <div className="card-body">
                <div className="mb-3 text-weather fs-4 fw-bold">02</div>
                <h6 className="text-dark mb-1">Weather</h6>
                <small className="text-muted">Live conditions</small>
              </div>
            </div>
          </Link>
        </div>
        <div className="col-sm-6 col-lg-3">
          <Link to="/recipes" className="text-decoration-none">
            <div className="card h-100 text-center py-4 bg-recipes" style={{ borderLeft: '4px solid #10b981' }}>
              <div className="card-body">
                <div className="mb-3 text-recipes fs-4 fw-bold">03</div>
                <h6 className="text-dark mb-1">Recipes</h6>
                <small className="text-muted">Find meals</small>
              </div>
            </div>
          </Link>
        </div>
        <div className="col-sm-6 col-lg-3">
          <Link to="/about" className="text-decoration-none">
            <div className="card h-100 text-center py-4 bg-contact" style={{ borderLeft: '4px solid #8b5cf6' }}>
              <div className="card-body">
                <div className="mb-3 text-contact fs-4 fw-bold">04</div>
                <h6 className="text-dark mb-1">About</h6>
                <small className="text-muted">Project info</small>
              </div>
            </div>
          </Link>
        </div>
      </div>

      {/* APIs Section */}
      <div className="py-5">
        <div className="text-center mb-4">
          <h5 className="text-dark fw-semibold">APIs Integrated</h5>
          <p className="text-muted small mb-0">Real-time data from trusted sources</p>
        </div>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="border-start border-3 border-primary ps-3">
              <h6 className="text-dark mb-2">OpenWeather API</h6>
              <p className="text-muted small mb-0">
                Real-time weather data including temperature, humidity, and conditions for any city worldwide.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="border-start border-3 border-primary ps-3">
              <h6 className="text-dark mb-2">DummyJSON API</h6>
              <p className="text-muted small mb-0">
                Product catalog with pricing, descriptions, ratings, and detailed product information.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="border-start border-3 border-primary ps-3">
              <h6 className="text-dark mb-2">TheMealDB API</h6>
              <p className="text-muted small mb-0">
                Real recipe database with meal images, ingredients, instructions, and cuisine categories.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="border-top pt-5 mt-4">
        <div className="row text-center">
          <div className="col-6 col-md-3 mb-4">
            <div className="text-primary fw-bold h5 mb-1">SPA</div>
            <small className="text-muted">Single Page App</small>
          </div>
          <div className="col-6 col-md-3 mb-4">
            <div className="text-primary fw-bold h5 mb-1">REST</div>
            <small className="text-muted">API Integration</small>
          </div>
          <div className="col-6 col-md-3 mb-4">
            <div className="text-primary fw-bold h5 mb-1">100%</div>
            <small className="text-muted">Responsive</small>
          </div>
          <div className="col-6 col-md-3 mb-4">
            <div className="text-primary fw-bold h5 mb-1">Live</div>
            <small className="text-muted">Real-time Data</small>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Home