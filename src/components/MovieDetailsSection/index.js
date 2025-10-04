import {Component} from 'react'

import Header from '../Header'
import CastCard from '../CastCard'
import './index.css'

class MovieDetailsSection extends Component {
  state = {
    movieDetailsObject: {},
    castDetailsList: [],
  }

  componentDidMount() {
    this.getMovieDetails()
  }

  movieFormattedData = data => ({
    id: data.id,
    movieName: data.title,
    imageUrl: `https://image.tmdb.org/t/p/w92${data.poster_path}`,
    rating: data.vote_average,
    duration: data.runtime,
    overview: data.overview,
    releaseDate: data.release_date,
  })

  castFormattedData = data => ({
    id: data.id,
    name: data.name,
    imageUrl: `https://image.tmdb.org/t/p/w92${data.profile_path}`,
    character: data.character,
  })

  getMovieDetails = async () => {
    const {match} = this.props
    const {params} = match
    const {id} = params
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${id}?api_key=3a1c3d295b316454bdd5f3473120c050&language=en-`,
    )

    const response2 = await fetch(
      `https://api.themoviedb.org/3/movie/${id}/credits?api_key=3a1c3d295b316454bdd5f3473120c050&language=en-US`,
    )

    const movieData = await response.json()

    const castData = await response2.json()

    const updatedMovieData = this.movieFormattedData(movieData)
    const updatedCastData = castData.cast.map(eachCast =>
      this.castFormattedData(eachCast),
    )

    this.setState({
      movieDetailsObject: updatedMovieData,
      castDetailsList: updatedCastData,
    })
  }

  render() {
    const {movieDetailsObject, castDetailsList} = this.state

    const {
      movieName,
      imageUrl,
      releaseDate,
      duration,
      rating,
      overview,
    } = movieDetailsObject

    const durationHours = Math.floor(duration / 60)
    const durationMinutes = duration % 60

    return (
      <>
        <Header />
        <div className="movie-app-container">
          <div className="movie-container">
            <img src={imageUrl} alt={movieName} className="detail-movie-img" />
            <div>
              <h1 className="movie-name">{movieName}</h1>
              <p className="movie-details">{`DATE: ${releaseDate}`}</p>
              <p className="movie-details">{overview}</p>
              <p className="movie-details">
                {`DURATION: ${durationHours} Hours ${durationMinutes} Minitues`}{' '}
              </p>
              <p>{`RATING: ${rating}`}</p>
            </div>
          </div>
          <h1 className="cast-details">Cast Details</h1>
          <ul className="cast-details-container">
            {castDetailsList.map(eachCast => (
              <CastCard castDetails={eachCast} key={eachCast.id} />
            ))}
          </ul>
        </div>
      </>
    )
  }
}

export default MovieDetailsSection
