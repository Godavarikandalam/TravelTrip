import {withRouter, Link} from 'react-router-dom'

import Cookies from 'js-cookie'

import {LuSun} from 'react-icons/lu'

import {FaRegMoon} from 'react-icons/fa'

import {CiHome, CiLogout} from 'react-icons/ci'

import {RiSuitcase2Line} from 'react-icons/ri'

import TripContext from '../../context/TripContext'

import './index.css'

const Header = props => (
  <TripContext.Consumer>
    {value => {
      const {isDarkTheme, toggleTheme} = value
      const onClickLogout = () => {
        Cookies.remove('jwt_token')
        const {history} = props
        history.replace('/login')
      }
      const navContainerlg = isDarkTheme
        ? 'dark-navContainerlg'
        : 'light-navContainerlg'
      const navContainersm = isDarkTheme
        ? 'dark-navContainersm'
        : 'light-navContainersm'
      const onClickToggleTheme = () => {
        toggleTheme()
      }
      const smIcon = isDarkTheme ? 'dark-sm-icon' : 'light-sm-icon'
      const navThemeIcon = isDarkTheme ? 'theme-icon' : 'light-theme-icon'
      return (
        <>
          <nav className={navContainersm}>
            <ul className="nav-container-list">
              <Link to="/">
                <li>
                  <CiHome className={smIcon} />
                </li>
              </Link>
              <Link to="/my-trips">
                <li>
                  <RiSuitcase2Line className={smIcon} />
                </li>
              </Link>

              <button
                type="button"
                onClick={onClickToggleTheme}
                className="toggle-theme"
              >
                {isDarkTheme ? (
                  <LuSun className={navThemeIcon} />
                ) : (
                  <FaRegMoon className={navThemeIcon} />
                )}
              </button>

              <button
                type="button"
                className="logout-sm"
                onClick={onClickLogout}
              >
                <li>
                  <CiLogout className={smIcon} />
                </li>
              </button>
            </ul>
          </nav>
          <nav className={navContainerlg}>
            <Link to="/">
              <h1 className="nav-logo">Travel Trip</h1>
            </Link>
            <ul className="nav-links-lg">
              <Link to="/">
                <li className="nav-link">Home</li>
              </Link>
              <Link to="/my-trips">
                <li className="nav-link">My Trips</li>
              </Link>
            </ul>
            <div className="theme-logout-container">
              <button
                type="button"
                onClick={onClickToggleTheme}
                className="toggle-theme"
              >
                {isDarkTheme ? (
                  <LuSun className="theme-icon" />
                ) : (
                  <FaRegMoon className="theme-icon" />
                )}
              </button>
              <button
                type="button"
                className="logout-btn"
                onClick={onClickLogout}
              >
                Logout
              </button>
            </div>
          </nav>
        </>
      )
    }}
  </TripContext.Consumer>
)

export default withRouter(Header)
