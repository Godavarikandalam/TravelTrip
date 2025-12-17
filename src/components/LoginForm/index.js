import {Component} from 'react'

import {Redirect} from 'react-router-dom'

import Cookies from 'js-cookie'

import {PiEyeLight, PiEyeSlash} from 'react-icons/pi'

import TripContext from '../../context/TripContext'

import './index.css'

class LoginForm extends Component {
  state = {
    username: '',
    password: '',
    isShowError: false,
    errorMsg: '',
    isShowPassword: false,
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onClickPasswordBtn = () => {
    this.setState(prevState => ({isShowPassword: !prevState.isShowPassword}))
  }

  submitSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30, path: '/'})
    history.replace('/')
  }

  submitFailure = errorMsg => {
    this.setState({errorMsg, isShowError: true})
  }

  handleSubmit = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetails = {username, password}
    const url = 'https://apis.ccbp.in/login'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.submitSuccess(data.jwt_token)
    } else {
      this.submitFailure(data.error_msg)
    }
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    const {
      username,
      password,
      isShowError,
      errorMsg,
      isShowPassword,
    } = this.state
    return (
      <TripContext.Consumer>
        {value => {
          const {isDarkTheme} = value
          const appContainer = isDarkTheme
            ? 'dark-appContainer'
            : 'light-appContainer'
          const formContainer = isDarkTheme
            ? 'dark-formContainer'
            : 'light-formContainer'
          const headingLogo = isDarkTheme
            ? 'dark-headingLogo'
            : 'light-headingLogo'
          const labelText = isDarkTheme ? 'dark-labelText' : 'light-labelText'
          return (
            <div className={appContainer}>
              <form className={formContainer} onSubmit={this.handleSubmit}>
                <h1 className={headingLogo}>Travel Trip</h1>
                <div className="input-container">
                  <label htmlFor="username" className={labelText}>
                    Username
                  </label>
                  <input
                    type="text"
                    className="inputText"
                    placeholder="Username"
                    id="username"
                    onChange={this.onChangeUsername}
                    value={username}
                  />
                </div>
                <div className="input-container">
                  <label htmlFor="password" className={labelText}>
                    Password
                  </label>
                  <div className="password-input-container">
                    <input
                      type={isShowPassword ? 'text' : 'password'}
                      className="passwordInputText"
                      placeholder="Password"
                      id="password"
                      onChange={this.onChangePassword}
                      value={password}
                    />
                    <button
                      type="button"
                      onClick={this.onClickPasswordBtn}
                      className="password-btn"
                      data-testid="show-password"
                    >
                      {isShowPassword ? <PiEyeSlash /> : <PiEyeLight />}
                    </button>
                  </div>
                </div>
                <button type="submit" className="login-btn">
                  Login
                </button>
                {isShowError && <p className="error-msg">{errorMsg}</p>}
              </form>
            </div>
          )
        }}
      </TripContext.Consumer>
    )
  }
}

export default LoginForm
