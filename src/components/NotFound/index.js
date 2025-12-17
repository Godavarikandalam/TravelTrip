import TripContext from '../../context/TripContext'
import './index.css'

const NotFound = () => (
  <TripContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      const notFoundAppContainer = isDarkTheme
        ? 'dark-notFoundAppContainer'
        : 'light-notFoundAppContainer'
      const notFoundHeading = isDarkTheme
        ? 'dark-notFoundHeading'
        : 'light-notFoundHeading'
      const notFoundDescription = isDarkTheme
        ? 'dark-notFoundDescription'
        : 'light-notFoundDescription'
      return (
        <div className={notFoundAppContainer}>
          <div className="NotFound-main-container">
            <img
              className="notFound-img"
              src="https://res.cloudinary.com/dx1hev0v1/image/upload/v1765024995/Group_7520_qp4nkw.png"
              alt="not found"
            />
            <h1 className={notFoundHeading}>Page Not Found</h1>
            <p className={notFoundDescription}>
              We are sorry, the page you requested could not be found.
            </p>
          </div>
        </div>
      )
    }}
  </TripContext.Consumer>
)

export default NotFound
