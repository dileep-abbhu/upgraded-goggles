import {Link} from 'react-router-dom'
import './index.css'

const NotFound = () => (
  <div className="not-found-container">
    <img
      src="https://res.cloudinary.com/dmpahguyq/image/upload/v1777886875/Group_ukulbc.png"
      alt="page not found"
      className="not-found-img"
    />
    <h1>PAGE NOT FOUND</h1>
    <p>we are sorry, the page you requested could not be found</p>
    <Link to="/">
      <button type="button" className="home-button">
        Home Page
      </button>
    </Link>
  </div>
)

export default NotFound
