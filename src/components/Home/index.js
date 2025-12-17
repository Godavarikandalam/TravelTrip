import {Link} from 'react-router-dom'

import Header from '../Header'

import './index.css'

import TripContext from '../../context/TripContext'

const Home = () => (
  <TripContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const homeAppContainer = isDarkTheme
        ? 'dark-homeAppContainer'
        : 'light-homeAppContainer'
      const homeMainHeading = isDarkTheme
        ? 'dark-homeMainHeading'
        : 'light-homeMainHeading'

      const homeMainDescription = isDarkTheme
        ? 'dark-homeMainDescription'
        : 'light-homeMainDescription'
      return (
        <div className={homeAppContainer}>
          <Header />
          <div className="homeMainContainer">
            <img
              src="https://res.cloudinary.com/dx1hev0v1/image/upload/v1765117460/image_5_nh7ki0.png"
              alt="trip"
              className="home-trip-image"
            />
            <div className="main-text-container">
              <h1 className={homeMainHeading}>Travel. Relax. Memories.</h1>
              <p className={homeMainDescription}>
                With travel trip you can experience new travel and the best
                tourist destinations.
              </p>
              <Link to="/book-a-new-trip">
                <button type="button" className="book-new-trip-btn">
                  Book a new trip
                </button>
              </Link>
            </div>
          </div>
        </div>
      )
    }}
  </TripContext.Consumer>
)

export default Home
