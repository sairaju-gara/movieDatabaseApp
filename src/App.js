import {Switch, Route} from 'react-router-dom'

import Home from './components/Home'

import TopRelatedMovies from './components/TopRelatedMovies'
import UpcomingMovies from './components/UpcomingMovies'
import MovieDetailsSection from './components/MovieDetailsSection'
import SearchedMovies from './components/SearchedMovies'

import './App.css'

const App = () => (
  <>
    <Switch>
      <Route exact path="/" component={Home} />
      <Route exact path="/top-rated" component={TopRelatedMovies} />
      <Route exact path="/upcoming" component={UpcomingMovies} />
      <Route exact path="/search/:searchInput" component={SearchedMovies} />
      <Route exact path="/movies/:id" component={MovieDetailsSection} />
    </Switch>
  </>
)

export default App
