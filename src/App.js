import {Component} from 'react'

import {Switch, Redirect, Route} from 'react-router-dom'

import ProtectedRoute from './components/ProtectedRoute'

import LoginForm from './components/LoginForm'

import Home from './components/Home'

import MyTrips from './components/MyTrips'

import BookNewTrip from './components/BookNewTrip'

import NotFound from './components/NotFound'

import TripContext from './context/TripContext'

import './App.css'

// Note: Use the lists in your code to pass the test cases

// Replace your code here
class App extends Component {
  state = {isDarkTheme: false, tripList: []}

  toggleTheme = () => {
    this.setState(prevState => ({isDarkTheme: !prevState.isDarkTheme}))
  }

  addTrip = tripDetails => {
    this.setState(prevState => ({
      tripList: [...prevState.tripList, tripDetails],
    }))
  }

  removeTrip = id => {
    const {tripList} = this.state
    const filteredData = tripList.filter(each => each.id !== id)
    this.setState({tripList: filteredData})
  }

  render() {
    const {isDarkTheme, tripList} = this.state
    return (
      <TripContext.Provider
        value={{
          isDarkTheme,
          tripList,
          toggleTheme: this.toggleTheme,
          addTrip: this.addTrip,
          removeTrip: this.removeTrip,
        }}
      >
        <Switch>
          <Route exact path="/login" component={LoginForm} />
          <ProtectedRoute exact path="/" component={Home} />
          <ProtectedRoute exact path="/my-trips" component={MyTrips} />
          <ProtectedRoute
            exact
            path="/book-a-new-trip"
            component={BookNewTrip}
          />
          <Route path="/not-found" component={NotFound} />
          <Redirect to="/not-found" />
        </Switch>
      </TripContext.Provider>
    )
  }
}

export default App
