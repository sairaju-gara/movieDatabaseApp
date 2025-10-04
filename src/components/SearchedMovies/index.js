import {Component} from 'react'

import Header from '../Header'
import MovieCard from '../MovieCard'
import './index.css'

class SearchedMovies extends Component {
  state = {
    searchedMoviesList: [],
    searchedMovie: '',
  }

  componentDidMount() {
    this.getSearchedMovies()
  }

  componentDidUpdate(prevProps) {
    const {match} = this.props

    if (match.params.searchInput !== prevProps.match.params.searchInput) {
      this.setState(
        {searchedMovie: match.params.searchInput},

        this.getSearchedMovies,
      )
    }
  }

  formattedData = data => ({
    id: data.id,
    movieName: data.title,
    imageUrl: `https://image.tmdb.org/t/p/w92${data.poster_path}`,
    rating: data.vote_average,
  })

  getSearchedMovies = async () => {
    const {match} = this.props

    const {params} = match

    const {searchInput} = params

    const apiUrl = `https://api.themoviedb.org/3/search/movie?api_key=3a1c3d295b316454bdd5f3473120c050&language=en-US&query=${searchInput}&page=1`
    const response = await fetch(apiUrl)
    const data = await response.json()
    const updatedData = data.results.map(eachResult =>
      this.formattedData(eachResult),
    )

    this.setState({searchedMoviesList: updatedData})
  }

  changeSearchedMovie = searchedMovie => {
    this.setState({searchedMovie})
  }

  onGetSearchedMovies = () => this.getSearchedMovies()

  render() {
    const {searchedMoviesList, searchedMovie} = this.state

    return (
      <div>
        <Header />
        <div className="search-movies-app-container">
          <h1 className="search-related-movies">Searched Movies</h1>
          <ul className="search-related-movies-container">
            {searchedMoviesList.map(eachMovie => (
              <MovieCard movieDetails={eachMovie} key={eachMovie.id} />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}
export default SearchedMovies

// searchedMovie={searchedMovie}

// changeSearchedMovie={this.changeSearchedMovie}
//          onGetSearchedMovies={this.onGetSearchedMovies}
