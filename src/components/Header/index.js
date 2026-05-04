import {useState} from 'react'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import {FaSearch} from 'react-icons/fa'
import './index.css'

const Header = props => {
  const [searchInput, setSearchInput] = useState('')

  const onChangeSearchInput = event => {
    setSearchInput(event.target.value)
  }

  const onClickSearch = () => {
    const {getSearchResults} = props
    if (getSearchResults) {
      getSearchResults(searchInput)
    }
  }

  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <nav className="header-container">
      <div className="nav-content">
        <div className="logo-container">
          <Link to="/">
            <img
              src="https://res.cloudinary.com/dmpahguyq/image/upload/v1777884677/Standard_Collection_8_ndfbpu.png"
              alt="website logo"
              className="website-logo"
            />
          </Link>
          <h1 className="logo-title">Insta Share</h1>
        </div>

        <div className="search-bar">
          <input
            type="search"
            placeholder="Search Caption"
            value={searchInput}
            onChange={onChangeSearchInput}
          />
          <button type="button" testid="searchIcon" onClick={onClickSearch}>
            <FaSearch />
          </button>
        </div>

        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/my-profile">Profile</Link>
          </li>
          <li>
            <button
              type="button"
              className="logout-btn"
              onClick={onClickLogout}
            >
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default withRouter(Header)
