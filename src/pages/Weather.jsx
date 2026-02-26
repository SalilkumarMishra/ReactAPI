import { useState } from 'react'
import WeatherCard from '../components/WeatherCard'

function Weather() {
  const [city, setCity] = useState('')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const API_KEY = '168862a7b9f497d3f85749af6d31c9e5'

  const fetchWeather = async (e) => {
    e.preventDefault()
    if (!city.trim()) return

    try {
      setLoading(true)
      setError(null)
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      )
      
      if (!response.ok) {
        throw new Error('City not found. Please check the city name.')
      }
      
      const data = await response.json()
      setWeather(data)
    } catch (err) {
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container py-5">
      
      {/* Header */}
      <div className="mb-5 page-header weather-header">
        <p className="text-uppercase small mb-2 text-weather fw-semibold">Live Conditions</p>
        <h1 className="display-6 fw-semibold text-dark mb-2">Weather</h1>
        <p className="text-secondary">Get real-time weather data for any city worldwide.</p>
      </div>

      {/* Search Form */}
      <form onSubmit={fetchWeather} className="mb-5">
        <div className="row g-3">
          <div className="col-md-5 col-lg-4">
            <input
              type="text"
              className="form-control border-0 bg-weather py-2"
              placeholder="Enter city name..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <div className="col-auto">
            <button type="submit" className="btn btn-weather px-4 py-2">
              Search
            </button>
          </div>
        </div>
      </form>

      {/* Loading */}
      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border spinner-border-sm text-secondary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted small">Fetching weather data...</p>
        </div>
      )}
      
      {/* Error */}
      {error && (
        <div className="alert alert-danger border-0 bg-danger bg-opacity-10" role="alert">
          {error}
        </div>
      )}
      
      {/* Weather Result */}
      {weather && (
        <div className="row">
          <div className="col-md-8 col-lg-6">
            <WeatherCard weather={weather} />
          </div>
        </div>
      )}

      {/* Empty State */}
      {!weather && !loading && !error && (
        <div className="text-center py-5">
          <div className="text-muted mb-3" style={{ fontSize: '3rem' }}>☀️</div>
          <p className="text-muted">Enter a city name to check the weather.</p>
        </div>
      )}
    </div>
  )
}

export default Weather
