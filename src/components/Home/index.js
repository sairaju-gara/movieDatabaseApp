import {Component} from 'react'

import Header from '../Header'
import MovieCard from '../MovieCard'
import './index.css'

class Home extends Component {
  state = {
    popularMoviesList: [],
  }

  componentDidMount() {
    this.getPopularMovies()
  }

  formattedData = data => ({
    id: data.id,
    movieName: data.title,
    imageUrl: `https://image.tmdb.org/t/p/w92${data.poster_path}`,
    rating: data.vote_average,
  })

  getPopularMovies = async () => {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=3a1c3d295b316454bdd5f3473120c050&language=en-US&page=1`,
    )
    const data = await response.json()
    const updatedData = data.results.map(eachResult =>
      this.formattedData(eachResult),
    )
    this.setState({popularMoviesList: updatedData})
  }

  render() {
    const {popularMoviesList} = this.state
    const {movieName} = popularMoviesList
    return (
      <>
        <Header movieName={movieName} />
        <div className="app-container">
          <h1 className="popular-movies">Popular Movies</h1>
          <ul className="popular-movies-container">
            {popularMoviesList.map(eachMovie => (
              <MovieCard movieDetails={eachMovie} key={eachMovie.id} />
            ))}
          </ul>
        </div>
      </>
    )
  }
}

export default Home
