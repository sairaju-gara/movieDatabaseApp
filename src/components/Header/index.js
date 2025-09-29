import {Link, withRouter} from 'react-router-dom'

import './index.css'

const Header = props => {
  const {
    changeSearchedMovie = () => {},
    onGetSearchedMovies = () => {},
    searchedMovie = '',
    history,
  } = props

  const onGetSearch = () => {
    onGetSearchedMovies()
    history.replace('/searchedMovies')
  }

  const onChangeSearchedMovie = event => changeSearchedMovie(event.target.value)

  return (
    <nav className="nav-container">
      <h1 className="movie-DB">movieDB</h1>
      <ul className="nav-menu">
        <Link to="/">
          <li className="nav-item">Popular</li>
        </Link>
        <Link to="/top-rated">
          <li className="nav-item">Top Rated</li>
        </Link>
        <Link to="/upcoming">
          <li className="nav-item">Upcoming</li>
        </Link>
      </ul>
      <div>
        <input
          type="search"
          className="serch-bar"
          placeholder="Search for a movie here!!!"
          value={searchedMovie}
          onChange={onChangeSearchedMovie}
        />

        <button type="button" className="search-btn" onClick={onGetSearch}>
          Search
        </button>
      </div>
    </nav>
  )
}

export default withRouter(Header)
