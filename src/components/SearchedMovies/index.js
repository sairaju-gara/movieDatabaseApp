import {Component} from 'react'

import Header from '../Header'
import MovieCard from '../MovieCard'
import './index.css'

class SearchedMovies extends Component {
  state = {
    searchedMovie: '',
    searchedMoviesList: [],
  }

  componentDidMount() {
    this.getSearchedMovies()
  }

  formattedData = data => ({
    id: data.id,
    movieName: data.title,
    imageUrl: `https://image.tmdb.org/t/p/w92${data.poster_path}`,
    rating: data.vote_average,
  })

  getSearchedMovies = async () => {
    const {searchedMovie} = this.state
    if (!searchedMovie.trim()) return
    const apiUrl = `https://api.themoviedb.org/3/search/movie?api_key=3a1c3d295b316454bdd5f3473120c050&language=en-US&query=${searchedMovie}&page=1`
    const response = await fetch(apiUrl)
    const data = await response.json()
    const updatedData = data.results.map(eachResult =>
      this.formattedData(eachResult),
    )

    console.log(updatedData)

    this.setState({searchedMoviesList: updatedData})
  }

  onGetSearchedMovies = () => this.getSearchedMovies()

  changeSearchedMovie = searchedMovie => {
    this.setState({searchedMovie})
  }

  render() {
    const {searchedMoviesList, searchedMovie} = this.state
    //console.log(searchedMoviesList)
    return (
      <>
        <Header
          searchedMovie={searchedMovie}
          changeSearchedMovie={this.changeSearchedMovie}
          onGetSearchedMovies={this.onGetSearchedMovies}
        />
        <div className='search-movies-app-container'>
          <h1 className='search-related-movies'>Searched Movies</h1>
          <ul className='search-related-movies-container'>
            {searchedMoviesList.map(eachMovie => (
              <MovieCard movieDetails={eachMovie} key={eachMovie.id} />
            ))}
          </ul>
        </div>
      </>
    )
  }
}
export default SearchedMovies
