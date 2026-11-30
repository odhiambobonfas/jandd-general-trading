import './PageHeader.css'

function PageHeader({ title, subtitle, backgroundImage }) {
  return (
    <div 
      className="page-header"
      style={backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : {}}
    >
      <div className="page-header-overlay"></div>
      <div className="container">
        <div className="page-header-content">
          <h1>{title}</h1>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>
    </div>
  )
}

export default PageHeader
