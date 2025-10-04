import {Component} from 'react'
import {Link, withRouter} from 'react-router-dom'
import './index.css'

class Header extends Component {
  state = {
    searchedMovie: ' ',
  }

  onChangeSearchedMovie = event => {
    this.setState({searchedMovie: event.target.value})
  }

  onGetSearch = () => {
    const {searchedMovie} = this.state

    const {history} = this.props
    history.push(`/search/${searchedMovie}`)
  }

  render() {
    const {searchedMovie} = this.state
    return (
      <nav className="nav-container">
        <h1 className="movie-DB">movieDB</h1>
        <ul className="nav-menu">
          <Link to="/">
            <li className="nav-item">
              <h1>Popular</h1>
            </li>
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
            className="search-bar"
            placeholder="Search for a movie here!!!"
            value={searchedMovie}
            onChange={this.onChangeSearchedMovie}
          />
          <button
            type="button"
            className="search-btn"
            onClick={this.onGetSearch}
          >
            Search
          </button>
        </div>
      </nav>
    )
  }
}

export default withRouter(Header)
