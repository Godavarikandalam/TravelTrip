import React from 'react'

const TripContext = React.createContext({
  isDarkTheme: false,
  toggleTheme: () => {},
  addTrip: () => {},
  removeTrip: () => {},
  tripList: [],
})

export default TripContext
