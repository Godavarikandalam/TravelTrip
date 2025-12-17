import {Component} from 'react'

import {BiErrorCircle} from 'react-icons/bi'

import {v4 as uuidv4} from 'uuid'

import Header from '../Header'

import TripContext from '../../context/TripContext'

import './index.css'

const stepsList = [
  {stepId: 'YOUR_DETAILS', displayText: 'Your Details'},
  {stepId: 'DATE_SELECTION', displayText: 'Date Selection'},
  {stepId: 'GUESTS', displayText: 'Guests'},
  {stepId: 'TRAVEL_ASSISTANCE', displayText: 'Travel Assistance'},
  {stepId: 'CONFIRMATION', displayText: 'Confirmation'},
]

const travelAssistanceList = [
  {value: 'car', displayText: 'Car'},
  {value: 'flight', displayText: 'Flight'},
  {value: 'bus', displayText: 'Bus'},
  {value: 'train', displayText: 'Train'},
]
class BookNewTrip extends Component {
  state = {
    activeStep: stepsList[0].stepId,
    username: '',
    startLocation: '',
    endLocation: '',
    isUsernameEmpty: false,
    isStartLocation: false,
    isEndLocation: false,
    startDate: '',
    endDate: '',
    isStartDate: false,
    isEndDate: false,
    adults: 1,
    children: 0,
    infants: 0,
    isTravelAssistanceChecked: false,
    travelAssistance: travelAssistanceList[0].value,
    stateStepsList: stepsList,
    isBookingConfirmed: false,
    isEndDateLess: false,
  }

  updateCompletion = (stepId, isCompleted) => {
    this.setState(prevState => ({
      stateStepsList: prevState.stateStepsList.map(step =>
        step.stepId === stepId ? {...step, completed: isCompleted} : step,
      ),
    }))
  }

  onChangeName = event => {
    this.setState({username: event.target.value})
  }

  onChangeStartLocation = event => {
    this.setState({startLocation: event.target.value})
  }

  onChangeEndLocation = event => {
    this.setState({endLocation: event.target.value})
  }

  onChangeStartDate = event => {
    this.setState({startDate: event.target.value})
  }

  onChangeEndDate = event => {
    this.setState({endDate: event.target.value})
  }

  onClickMinusAdults = () => {
    const {adults} = this.state
    if (adults >= 2) {
      this.setState(prevState => ({adults: prevState.adults - 1}))
    }
  }

  onClickMinusChildren = () => {
    const {children} = this.state
    if (children >= 1) {
      this.setState(prevState => ({children: prevState.children - 1}))
    }
  }

  onClickMinusInfants = () => {
    const {infants} = this.state
    if (infants >= 1) {
      this.setState(prevState => ({infants: prevState.infants - 1}))
    }
  }

  onClickPlusAdults = () => {
    this.setState(prevState => ({adults: prevState.adults + 1}))
  }

  onClickPlusChildren = () => {
    this.setState(prevState => ({children: prevState.children + 1}))
  }

  onClickPlusInfants = () => {
    this.setState(prevState => ({infants: prevState.infants + 1}))
  }

  onChangeTravel = () => {
    this.setState(prevState => ({
      isTravelAssistanceChecked: !prevState.isTravelAssistanceChecked,
    }))
  }

  onChangeActiveTravel = event => {
    this.setState({travelAssistance: event.target.value})
  }

  onNextDetails = event => {
    const {username, startLocation, endLocation} = this.state
    event.preventDefault()
    if (username === '') {
      this.setState({isUsernameEmpty: true})
    } else {
      this.setState({isUsernameEmpty: false})
    }

    if (startLocation === '') {
      this.setState({isStartLocation: true})
    } else {
      this.setState({isEndLocation: false})
    }

    if (endLocation === '') {
      this.setState({isEndLocation: true})
    } else {
      this.setState({isEndLocation: false})
    }

    if (!(startLocation === '' || endLocation === '')) {
      this.setState({activeStep: stepsList[1].stepId})
      this.updateCompletion(stepsList[0].stepId, true)
    }
  }

  renderUserDetails = isDarkTheme => {
    const {
      isUsernameEmpty,
      isStartLocation,
      isEndLocation,
      username,
      startLocation,
      endLocation,
    } = this.state
    const formHeading = isDarkTheme ? 'dark-formHeading' : 'light-formHeading'
    const labelName = isDarkTheme ? 'dark-labelName' : 'light-labelName'
    const formDescription = isDarkTheme
      ? 'dark-formDescription'
      : 'light-formDescription'
    return (
      <form className="form-container" onSubmit={this.onNextDetails}>
        <h1 className={formHeading}>Your Details</h1>
        <p className={formDescription}>Enter your name and location details</p>
        <div className="success-container">
          <div className="input-container">
            <label htmlFor="name" className={labelName}>
              Name
            </label>
            <div
              className={
                !isUsernameEmpty
                  ? 'input-text-container'
                  : 'error-text-container'
              }
            >
              <input
                type="text"
                id="name"
                placeholder="Enter name"
                onChange={this.onChangeName}
                value={username}
                className={!isUsernameEmpty ? 'input-text' : 'name-empty'}
              />
              {isUsernameEmpty && <BiErrorCircle color="#EF4444" size="25" />}
            </div>
            {isUsernameEmpty && <p className="error-text">Enter your name</p>}
          </div>
          <div className="input-container">
            <label htmlFor="startLocation" className={labelName}>
              Start Location
            </label>
            <div
              className={
                !isStartLocation
                  ? 'input-text-container'
                  : 'error-text-container'
              }
            >
              <input
                type="text"
                id="startLocation"
                value={startLocation}
                placeholder="Enter start location"
                onChange={this.onChangeStartLocation}
                className={!isStartLocation ? 'input-text' : 'name-empty'}
              />
              {isStartLocation && <BiErrorCircle color="#EF4444" size="30" />}
            </div>
            {isStartLocation && (
              <p className="error-text">Enter your start location</p>
            )}
          </div>
          <div className="input-container">
            <label htmlFor="endLocation" className={labelName}>
              End Location
            </label>
            <div
              className={
                !isEndLocation ? 'input-text-container' : 'error-text-container'
              }
            >
              <input
                type="text"
                value={endLocation}
                onChange={this.onChangeEndLocation}
                id="endLocation"
                placeholder="Enter end location"
                className={!isEndLocation ? 'input-text' : 'name-empty'}
              />
              {isEndLocation && <BiErrorCircle color="#EF4444" size="30" />}
            </div>
            {isEndLocation && (
              <p className="error-text">Enter your end location</p>
            )}
          </div>
          <button type="submit" className="bookNewTrip-btn">
            Next
          </button>
        </div>
      </form>
    )
  }

  renderDate = isDarkTheme => {
    const {
      startDate,
      endDate,
      isStartDate,
      isEndDate,
      isEndDateLess,
    } = this.state

    const formHeading = isDarkTheme ? 'dark-formHeading' : 'light-formHeading'
    const labelName = isDarkTheme ? 'dark-labelName' : 'light-labelName'
    const formDescription = isDarkTheme
      ? 'dark-formDescription'
      : 'light-formDescription'
    return (
      <form className="form-container" onSubmit={this.onNextGuestsForm}>
        <h1 className={formHeading}>Date Selection</h1>
        <p className={formDescription}>Select your Start and End Date.</p>
        <div className="success-container">
          <div className="input-container">
            <label className={labelName} htmlFor="startDate">
              Start Date
            </label>
            <div
              className={
                isStartDate ? 'error-text-container' : 'input-text-container'
              }
            >
              <input
                className={!isStartDate ? 'input-text' : 'name-empty'}
                type="date"
                value={startDate}
                onChange={this.onChangeStartDate}
                id="startDate"
              />
              {isStartDate && <BiErrorCircle color="#EF4444" size="30" />}
            </div>
            {isStartDate && <p className="error-text">Select start date</p>}
          </div>
          <div className="input-container">
            <label className={labelName} htmlFor="endDate">
              End Date
            </label>
            <div
              className={
                isEndDate ? 'error-text-container' : 'input-text-container'
              }
            >
              <input
                className={!isEndDate ? 'input-text' : 'name-empty'}
                type="date"
                value={endDate}
                onChange={this.onChangeEndDate}
                id="endDate"
              />
              {isEndDate && <BiErrorCircle color="#EF4444" size="30" />}
            </div>
            {isEndDate && <p className="error-text">Select end date</p>}
            {isEndDateLess && (
              <p className="error-text">
                The end date cannot be less than the start date
              </p>
            )}
          </div>
          <div className="buttons-container">
            <button
              type="button"
              onClick={this.previousUserDetails}
              className="previous-btn"
            >
              Previous
            </button>
            <button type="submit" className="bookNewTrip-btn">
              Next
            </button>
          </div>
        </div>
      </form>
    )
  }

  previousUserDetails = () => {
    this.setState({activeStep: stepsList[0].stepId})
    this.updateCompletion(stepsList[0].stepId, false)
  }

  onNextGuestsForm = event => {
    event.preventDefault()
    const {startDate, endDate} = this.state
    if (startDate === '') {
      this.setState({isStartDate: true})
    } else {
      this.setState({isStartDate: false})
    }

    if (endDate === '') {
      this.setState({isEndDate: true})
    } else {
      this.setState({isEndDate: false})
    }
    if (endDate < startDate) {
      this.setState({isEndDateLess: true})
    } else {
      this.setState({isEndDateLess: false})
    }
    if (!(startDate === '' || endDate === '')) {
      if (endDate >= startDate) {
        this.setState({activeStep: stepsList[2].stepId})
        this.updateCompletion(stepsList[1].stepId, true)
      }
    }
  }

  renderGuests = isDarkTheme => {
    const {adults, children, infants} = this.state
    const formHeading = isDarkTheme ? 'dark-formHeading' : 'light-formHeading'
    const labelName = isDarkTheme ? 'dark-labelName' : 'light-labelName'
    const formDescription = isDarkTheme
      ? 'dark-formDescription'
      : 'light-formDescription'
    return (
      <form className="form-container" onSubmit={this.onNextTravel}>
        <h1 className={formHeading}>Guests</h1>
        <p className={formDescription}>Select your Guests</p>
        <div className="success-container">
          <div className="guests-input-container">
            <div className="guests-input-text">
              <p className={labelName}>Adults</p>
              <p className={labelName}>Age 13 or above</p>
            </div>
            <div className="input-control-container">
              <button
                type="button"
                onClick={this.onClickMinusAdults}
                className="control-btn"
              >
                -
              </button>
              <p className={labelName}>{adults}</p>
              <button
                type="button"
                onClick={this.onClickPlusAdults}
                className="control-btn"
              >
                +
              </button>
            </div>
          </div>
          <hr className="hrLine" />
          <div className="guests-input-container">
            <div className="guests-input-text">
              <p className={labelName}>Children</p>
              <p className={labelName}>Age 2-12</p>
            </div>
            <div className="input-control-container">
              <button
                type="button"
                onClick={this.onClickMinusChildren}
                className="control-btn"
              >
                -
              </button>
              <p className={labelName}>{children}</p>
              <button
                type="button"
                onClick={this.onClickPlusChildren}
                className="control-btn"
              >
                +
              </button>
            </div>
          </div>
          <hr className="hrLine" />
          <div className="guests-input-container">
            <div className="guests-input-text">
              <p className={labelName}>Infants</p>
              <p className={labelName}>Under 2</p>
            </div>
            <div className="input-control-container">
              <button
                type="button"
                onClick={this.onClickMinusInfants}
                className="control-btn"
              >
                -
              </button>
              <p className={labelName}>{infants}</p>
              <button
                type="button"
                onClick={this.onClickPlusInfants}
                className="control-btn"
              >
                +
              </button>
            </div>
          </div>
          <div className="buttons-container">
            <button
              type="button"
              onClick={this.previousDateDetails}
              className="previous-btn"
            >
              Previous
            </button>
            <button type="submit" className="bookNewTrip-btn">
              Next
            </button>
          </div>
        </div>
      </form>
    )
  }

  onNextTravel = event => {
    event.preventDefault()
    this.setState({activeStep: stepsList[3].stepId})
    this.updateCompletion(stepsList[2].stepId, true)
  }

  previousDateDetails = () => {
    this.setState({activeStep: stepsList[1].stepId})
    this.updateCompletion(stepsList[1].stepId, false)
  }

  renderTravelAssistance = isDarkTheme => {
    const {isTravelAssistanceChecked, travelAssistance} = this.state
    const formHeading = isDarkTheme ? 'dark-formHeading' : 'light-formHeading'
    const labelName = isDarkTheme ? 'dark-labelName' : 'light-labelName'
    const formDescription = isDarkTheme
      ? 'dark-formDescription'
      : 'light-formDescription'
    return (
      <form className="form-container" onSubmit={this.nextConfirmDetails}>
        <h1 className={formHeading}>Travel Assistance</h1>
        <p className={formDescription}>Select your Travel Assistance.</p>
        <div className="success-container">
          <div className="travel-check-container">
            <input
              type="checkbox"
              checked={isTravelAssistanceChecked}
              id="travelAssistance"
              onChange={this.onChangeTravel}
            />
            <label className={labelName} htmlFor="travelAssistance">
              Travel Assistance Needed
            </label>
          </div>
          {isTravelAssistanceChecked && (
            <select
              value={travelAssistance}
              className="select-container"
              onChange={this.onChangeActiveTravel}
            >
              {travelAssistanceList.map(each => (
                <option key={each.displayText} value={each.displayText}>
                  {each.displayText}
                </option>
              ))}
            </select>
          )}
          <div className="buttons-container">
            <button
              type="button"
              onClick={this.previousGuestDetails}
              className="previous-btn"
            >
              Previous
            </button>
            <button type="submit" className="bookNewTrip-btn">
              Next
            </button>
          </div>
        </div>
      </form>
    )
  }

  nextConfirmDetails = event => {
    event.preventDefault()
    this.setState({activeStep: stepsList[4].stepId})
    this.updateCompletion(stepsList[3].stepId, true)
  }

  previousGuestDetails = () => {
    this.setState({activeStep: stepsList[2].stepId})
    this.updateCompletion(stepsList[2].stepId, false)
  }

  renderConfirmDetails = (isDarkTheme, addTrip) => {
    const {
      username,
      startLocation,
      endLocation,
      startDate,
      endDate,
      adults,
      children,
      infants,
      travelAssistance,
      isTravelAssistanceChecked,
    } = this.state
    const formHeading = isDarkTheme ? 'dark-formHeading' : 'light-formHeading'
    const formDescription = isDarkTheme
      ? 'dark-formDescription'
      : 'light-formDescription'
    const confirmDetailsHeading = isDarkTheme
      ? 'dark-confirmDetailsHeading'
      : 'light-confirmDetailsHeading'
    const confirmDetailsDescription = isDarkTheme
      ? 'dark-confirmDetailsDescription'
      : 'light-confirmDetailsDescription'
    const travelObj = {id: uuidv4(), endLocation, startDate, endDate}
    const onClickConfirm = event => {
      event.preventDefault()
      addTrip(travelObj)
      this.setState(prevState => ({
        isBookingConfirmed: !prevState.isBookingConfirmed,
      }))
      this.updateCompletion(stepsList[4].stepId, true)
    }
    return (
      <form className="form-container" onSubmit={onClickConfirm}>
        <h1 className={formHeading}>Confirmation</h1>
        <p className={formDescription}>Confirm your details</p>
        <ul className="success-container">
          <li className="confirm-details">
            <p className={confirmDetailsHeading}>Name:</p>
            <p className={confirmDetailsDescription}>{username}</p>
          </li>
          <li className="confirm-details">
            <p className={confirmDetailsHeading}>Start Location:</p>
            <p className={confirmDetailsDescription}>{startLocation}</p>
          </li>
          <li className="confirm-details">
            <p className={confirmDetailsHeading}>End Location:</p>
            <p className={confirmDetailsDescription}>{endLocation}</p>
          </li>
          <li className="confirm-details">
            <p className={confirmDetailsHeading}>Start Date:</p>
            <p className={confirmDetailsDescription}>{startDate}</p>
          </li>
          <li className="confirm-details">
            <p className={confirmDetailsHeading}>End Date:</p>
            <p className={confirmDetailsDescription}>{endDate}</p>
          </li>
          <li className="confirm-details">
            <p className={confirmDetailsHeading}>Guests:</p>
            <p className={confirmDetailsDescription}>
              {adults + children + infants}
            </p>
          </li>
          {isTravelAssistanceChecked && (
            <li className="confirm-details">
              <p className={confirmDetailsHeading}>Travel Assistance:</p>
              <p className={confirmDetailsDescription}>{travelAssistance}</p>
            </li>
          )}
        </ul>
        <div className="buttons-container">
          <button
            type="button"
            onClick={this.onClickCancel}
            className="previous-btn"
          >
            Cancel
          </button>
          <button type="submit" className="bookNewTrip-btn">
            Confirm
          </button>
        </div>
      </form>
    )
  }

  onClickCancel = () => {
    this.setState({
      username: '',
      startLocation: '',
      endLocation: '',
      startDate: '',
      endDate: '',
      adults: 1,
      infants: 0,
      children: 0,
      isTravelAssistanceChecked: false,
      travelAssistance: '',
      activeStep: stepsList[0].stepId,
      isBookingConfirmed: false,
      stateStepsList: stepsList.map(each => ({...each, completed: false})),
    })
    this.updateCompletion(stepsList[0].stepId, false)
  }

  renderAllForms = (isDarkTheme, addTrip) => {
    const {activeStep} = this.state
    switch (activeStep) {
      case stepsList[0].stepId:
        return this.renderUserDetails(isDarkTheme)
      case stepsList[1].stepId:
        return this.renderDate(isDarkTheme)
      case stepsList[2].stepId:
        return this.renderGuests(isDarkTheme)
      case stepsList[3].stepId:
        return this.renderTravelAssistance(isDarkTheme)
      case stepsList[4].stepId:
        return this.renderConfirmDetails(isDarkTheme, addTrip)
      default:
        return null
    }
  }

  renderSuccess = isDarkTheme => {
    const successContainerHeading = isDarkTheme
      ? 'dark-successContainerHeading'
      : 'light-successContainerHeading'
    const successContainerDescription = isDarkTheme
      ? 'dark-successContainerDescription'
      : 'light-successContainerDescription'
    return (
      <form className="success-container" onSubmit={this.successTrip}>
        <img
          src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
          alt="Success"
          className="tick-icon-success"
        />
        <h1 className={successContainerHeading}>Awesome!</h1>
        <p className={successContainerDescription}>
          Your booking has been confirmed.
        </p>
        <button type="submit" className="bookNewTrip-btn">
          Book a New Trip
        </button>
      </form>
    )
  }

  successTrip = event => {
    event.preventDefault()
    this.setState({
      username: '',
      startLocation: '',
      endLocation: '',
      startDate: '',
      endDate: '',
      adults: 1,
      infants: 0,
      children: 0,
      isTravelAssistanceChecked: false,
      travelAssistance: '',
      activeStep: stepsList[0].stepId,
      isBookingConfirmed: false,
      stateStepsList: stepsList.map(each => ({...each, completed: false})),
    })
    this.updateCompletion(stepsList[0].stepId, false)
  }

  getBasicForm = (isDarkTheme, addTrip) => {
    const {stateStepsList, activeStep, isBookingConfirmed} = this.state
    const bookNewTripMainContainer = isDarkTheme
      ? 'dark-bookNewTripMainContainer'
      : 'light-bookNewTripMainContainer'
    return (
      <div className={bookNewTripMainContainer}>
        <ul className="lgsideBar">
          {stateStepsList.map((eachLgStep, index) => (
            <li className="sideBarLgItem" key={eachLgStep.stepId}>
              {eachLgStep.completed ? (
                <img
                  src="https://assets.ccbp.in/frontend/react-js/travel-trip-steps-successfully-completed-img.png"
                  alt={eachLgStep.displayText}
                  className="tick-icon"
                />
              ) : (
                <p
                  className={
                    activeStep === eachLgStep.stepId
                      ? 'number-active-icon'
                      : 'number-icon'
                  }
                >
                  {index + 1}
                </p>
              )}
              <p
                className={
                  activeStep === eachLgStep.stepId
                    ? 'step-active-name'
                    : 'step-name'
                }
              >
                {eachLgStep.displayText}
              </p>
            </li>
          ))}
        </ul>
        <ul className="smHrLineBar">
          {stateStepsList.map(eachLgStep => (
            <li
              key={eachLgStep.stepId}
              className={
                activeStep === eachLgStep.stepId ? 'active-hr-line' : 'hr-line'
              }
            />
          ))}
        </ul>
        {isBookingConfirmed
          ? this.renderSuccess(isDarkTheme)
          : this.renderAllForms(isDarkTheme, addTrip)}
      </div>
    )
  }

  render() {
    return (
      <TripContext.Consumer>
        {value => {
          const {isDarkTheme, addTrip} = value

          const bookNewTripAppContainer = isDarkTheme
            ? 'dark-bookNewTripAppContainer'
            : 'light-bookNewTripAppContainer'

          return (
            <div className={bookNewTripAppContainer}>
              <Header />
              {this.getBasicForm(isDarkTheme, addTrip)}
            </div>
          )
        }}
      </TripContext.Consumer>
    )
  }
}

export default BookNewTrip
