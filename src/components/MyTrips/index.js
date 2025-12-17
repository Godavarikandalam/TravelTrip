import {Link} from 'react-router-dom'

import './index.css'

import TripContext from '../../context/TripContext'

import TripItem from '../TripItem'

import Header from '../Header'

const MyTrips = () => (
  <TripContext.Consumer>
    {value => {
      const {isDarkTheme, tripList} = value
      const myTripsContainer = isDarkTheme
        ? 'dark-myTripsContainer'
        : 'light-myTripsContainer'
      const myTripsHeading = isDarkTheme
        ? 'dark-myTripsHeading'
        : 'light-myTripsHeading'
      const noTripsHeading = isDarkTheme
        ? 'dark-noTripsHeading'
        : 'light-noTripsHeading'
      const noTripsDescription = isDarkTheme
        ? 'dark-noTripsDescription'
        : 'light-noTripsDescription'
      return (
        <div className={myTripsContainer}>
          <Header />
          <div className="myTrips-main-container">
            <h1 className={myTripsHeading}>My Trips</h1>
            {tripList.length !== 0 ? (
              <ul className="trip-list-container">
                {tripList.map(each => (
                  <TripItem details={each} key={each.id} />
                ))}
              </ul>
            ) : (
              <div className="no-trips">
                <img
                  src="https://res.cloudinary.com/dx1hev0v1/image/upload/v1765435856/Frame_1000003903_s2loba.png"
                  alt="no trips"
                  className="no-trips-image"
                />
                <h1 className={noTripsHeading}>No upcoming trips.</h1>
                <p className={noTripsDescription}>
                  When you book a trip, you will see your trip details here.
                </p>
                <Link to="/book-a-new-trip">
                  <button type="button" className="bookNewTrip-btn">
                    Book a new trip
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )
    }}
  </TripContext.Consumer>
)

export default MyTrips
