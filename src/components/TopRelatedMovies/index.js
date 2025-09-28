import {Component} from 'react'

import Header from '../Header'
import MovieCard from '../MovieCard'
import './index.css'

class TopRelatedMovies extends Component {
  state = {
    topRelatedMoviesList: [],
  }

  componentDidMount() {
    this.getTopRelatedMovies()
  }

  formattedData = data => ({
    id: data.id,
    movieName: data.title,
    imageUrl: `https://image.tmdb.org/t/p/w92${data.poster_path}`,
    rating: data.vote_average,
  })

  getTopRelatedMovies = async () => {
    const response = await fetch(
      'https://api.themoviedb.org/3/movie/top_rated?api_key=3a1c3d295b316454bdd5f3473120c050&language=en-US&page=1',
    )
    const data = await response.json()
    const updatedData = data.results.map(eachResult =>
      this.formattedData(eachResult),
    )
    this.setState({topRelatedMoviesList: updatedData})
  }

  render() {
    const {topRelatedMoviesList} = this.state
    const {movieName} = topRelatedMoviesList
    return (
      <>
        <Header movieName={movieName} />
        <div className="app-container">
          <h1 className="top-related-movies">Top Related Movies</h1>
          <ul className="top-related-movies-container">
            {topRelatedMoviesList.map(eachMovie => (
              <MovieCard movieDetails={eachMovie} key={eachMovie.id} />
            ))}
          </ul>
        </div>
      </>
    )
  }
}

export default TopRelatedMovies
