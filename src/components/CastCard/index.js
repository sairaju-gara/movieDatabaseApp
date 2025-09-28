import './index.css'

const CastCard = props => {
  const {castDetails} = props

  const {name, character, imageUrl} = castDetails
  return (
    <li className="cast-card">
      <img src={imageUrl} alt={name} className="movie-img" />
      <p className="actor-name">{name}</p>
      <p className="character">{character}</p>
    </li>
  )
}
export default CastCard
