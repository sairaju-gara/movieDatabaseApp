import {Link} from 'react-router-dom'

import './index.css'

const MovieCard = props => {
  const {movieDetails} = props

  const {id, movieName, rating, imageUrl} = movieDetails
  return (
    <li className="movie-card">
      <img src={imageUrl} alt={movieName} className="movie-img" />
      <p className="movie-name">{movieName}</p>
      <p className="movie-rating">{rating}</p>
      <Link to={`/movies/${id}`}>
        <button type="button" className="view-details-btn">
          View Details
        </button>
      </Link>
    </li>
  )
}
export default MovieCard
