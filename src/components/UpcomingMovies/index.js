import {Component} from 'react'

import Header from '../Header'
import MovieCard from '../MovieCard'
import './index.css'

class UpcomingMovies extends Component {
  state = {
    upcomingdMoviesList: [],
  }

  componentDidMount() {
    this.getUpcomingMovies()
  }

  formattedData = data => ({
    id: data.id,
    movieName: data.title,
    imageUrl: `https://image.tmdb.org/t/p/w92${data.poster_path}`,
    rating: data.vote_average,
  })

  getUpcomingMovies = async () => {
    const response = await fetch(
      'https://api.themoviedb.org/3/movie/upcoming?api_key=3a1c3d295b316454bdd5f3473120c050&language=en-US&page=1',
    )
    const data = await response.json()
    const updatedData = data.results.map(eachResult =>
      this.formattedData(eachResult),
    )
    this.setState({upcomingdMoviesList: updatedData})
  }

  render() {
    const {upcomingdMoviesList} = this.state
    const {movieName} = upcomingdMoviesList
    return (
      <>
        <Header movieName={movieName} />
        <div className="app-container">
          <h1 className="upcoming-movies">Upcoming Movies</h1>
          <ul className="upcoming-movies-container">
            {upcomingdMoviesList.map(eachMovie => (
              <MovieCard movieDetails={eachMovie} key={eachMovie.id} />
            ))}
          </ul>
        </div>
      </>
    )
  }
}

export default UpcomingMovies
