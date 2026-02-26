function About() {
  return (
    <div className="container py-5">
      
      {/* Header */}
      <div className="text-center mb-5 pb-4">
        <p className="text-uppercase text-muted small mb-2">Learn More</p>
        <h1 className="display-5 fw-semibold text-dark mb-3">About This Project</h1>
        <p className="lead text-secondary mx-auto" style={{ maxWidth: '650px' }}>
          A modern React application demonstrating component-based architecture, 
          REST API integration, and responsive design principles.
        </p>
      </div>

      {/* Technologies */}
      <div className="mb-5">
        <div className="text-center mb-4">
          <h5 className="text-dark fw-semibold">Technologies Used</h5>
          <p className="text-muted small">Built with modern web development tools</p>
        </div>
        
        <div className="row g-4">
          <div className="col-md-4 col-sm-6">
            <div className="card border-0 bg-light h-100">
              <div className="card-body py-4">
                <div className="text-primary fw-bold mb-2">React</div>
                <p className="text-muted small mb-0">
                  JavaScript library for building user interfaces with 
                  component-based architecture and virtual DOM.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6">
            <div className="card border-0 bg-light h-100">
              <div className="card-body py-4">
                <div className="text-primary fw-bold mb-2">React Router</div>
                <p className="text-muted small mb-0">
                  Declarative routing enabling seamless navigation 
                  between views without page reloads.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6">
            <div className="card border-0 bg-light h-100">
              <div className="card-body py-4">
                <div className="text-primary fw-bold mb-2">REST API</div>
                <p className="text-muted small mb-0">
                  Integration with external APIs using Fetch API 
                  to retrieve real-time data.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6">
            <div className="card border-0 bg-light h-100">
              <div className="card-body py-4">
                <div className="text-primary fw-bold mb-2">Bootstrap</div>
                <p className="text-muted small mb-0">
                  CSS framework for responsive design with 
                  pre-built components and grid system.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6">
            <div className="card border-0 bg-light h-100">
              <div className="card-body py-4">
                <div className="text-primary fw-bold mb-2">useState</div>
                <p className="text-muted small mb-0">
                  React Hook for managing component state 
                  and dynamic data updates.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4 col-sm-6">
            <div className="card border-0 bg-light h-100">
              <div className="card-body py-4">
                <div className="text-primary fw-bold mb-2">useEffect</div>
                <p className="text-muted small mb-0">
                  React Hook for handling side effects 
                  like API calls and subscriptions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="border-top pt-5">
        <div className="text-center mb-4">
          <h5 className="text-dark fw-semibold">Project Highlights</h5>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="row g-3">
              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <span className="text-primary me-3">✓</span>
                  <span className="text-secondary">Responsive design</span>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <span className="text-primary me-3">✓</span>
                  <span className="text-secondary">Clean interface</span>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <span className="text-primary me-3">✓</span>
                  <span className="text-secondary">Real-time API data</span>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <span className="text-primary me-3">✓</span>
                  <span className="text-secondary">Search functionality</span>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <span className="text-primary me-3">✓</span>
                  <span className="text-secondary">Loading states</span>
                </div>
              </div>
              <div className="col-sm-6">
                <div className="d-flex align-items-center">
                  <span className="text-primary me-3">✓</span>
                  <span className="text-secondary">Client-side routing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}

export default About
