function WeatherCard({ weather }) {
  if (!weather) return null

  return (
    <div className="card border-0 text-white" style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)' }}>
      <div className="card-body p-4">
        <p className="text-uppercase small text-white-50 mb-1">{weather.sys?.country}</p>
        <h3 className="fw-semibold mb-4">{weather.name}</h3>
        
        <div className="display-3 fw-bold mb-2">{Math.round(weather.main?.temp)}°</div>
        <p className="text-capitalize text-white-50 mb-4">{weather.weather?.[0]?.description}</p>
        
        <div className="row g-3">
          <div className="col-4">
            <p className="text-white-50 small mb-1">Humidity</p>
            <p className="fw-semibold mb-0">{weather.main?.humidity}%</p>
          </div>
          <div className="col-4">
            <p className="text-white-50 small mb-1">Wind</p>
            <p className="fw-semibold mb-0">{weather.wind?.speed} m/s</p>
          </div>
          <div className="col-4">
            <p className="text-white-50 small mb-1">Feels Like</p>
            <p className="fw-semibold mb-0">{Math.round(weather.main?.feels_like)}°</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
