import TripContext from '../../context/TripContext'
import './index.css'

const TripItem = props => (
  <TripContext.Consumer>
    {value => {
      const {isDarkTheme, removeTrip} = value
      const {details} = props
      const {id, endLocation, startDate, endDate} = details
      const tripItemContainer = isDarkTheme
        ? 'dark-tripItemContainer'
        : 'light-tripItemContainer'
      const myTripsPlace = isDarkTheme
        ? 'dark-myTripsPlace'
        : 'light-myTripsPlace'
      const dateText = isDarkTheme ? 'dark-dateText' : 'light-dateText'

      const cancelBtn = isDarkTheme ? 'dark-cancelBtn' : 'light-cancelBtn'

      const onClickCancel = () => {
        removeTrip(id)
      }
      return (
        <li className={tripItemContainer}>
          <h1 className={myTripsPlace}>{endLocation}</h1>
          <div className="date-container">
            <p className={dateText}>Date</p>
            <p className={dateText}>
              {startDate} to {endDate}
            </p>
          </div>
          <button type="button" onClick={onClickCancel} className={cancelBtn}>
            Cancel
          </button>
        </li>
      )
    }}
  </TripContext.Consumer>
)

export default TripItem
