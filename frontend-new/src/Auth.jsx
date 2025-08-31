/**
 * Authentication utilities for the CEMS Admin application.
 * This module provides authentication-related functionality including login, logout,
 * token management, and permission handling.
 *
 * @module Auth
 * @file Auth.jsx
 */

/**
 * Creates an HTTP request header with the authentication token.
 * Retrieves the JWT token from local storage and formats it for use in API requests.
 *
 * @returns {Object} An object containing the Authorization header with the Bearer token
 */

/**
 * Authentication provider object that implements the react-admin authentication methods.
 * Handles user authentication, permission checking, and session management.
 *
 * @type {Object}
 * @property {Function} login - Authenticates a user with their credentials
 * @property {Function} checkError - Checks if an error response indicates an authentication problem
 * @property {Function} checkAuth - Verifies if the user is authenticated
 * @property {Function} logout - Logs the user out
 * @property {Function} getIdentity - Retrieves the authenticated user's identity information
 * @property {Function} getPermissions - Retrieves the authenticated user's permissions
 */
import { jwtDecode } from 'jwt-decode'

export const httpClient = () => {
  const { token } = JSON.parse(localStorage.getItem('auth')) || {}
  return { Authorization: `Bearer ${token}` }
}

export const authProvider = {
  // authentication
  login: ({ username, password }) => {
    const request = new Request(
      import.meta.env.VITE_APP_API_URL + '/users/login',
      {
        method: 'POST',
        body: JSON.stringify({ email: username, password }),
        headers: new Headers({ 'Content-Type': 'application/json' }),
      },
    )
    return fetch(request)
      .then((response) => {
        if (response.status < 200 || response.status >= 300) {
          throw new Error(response.statusText)
        }

        return response.json()
      })
      .catch((error) => {
        console.error('Fetch request failed:', error)
      })
      .then((auth) => {
        const decodedToken = jwtDecode(auth.token)
        if (!decodedToken) {
          throw new Error('Invalid token')
        }

        if (!decodedToken.name) {
          decodedToken.name = decodedToken.email
        }

        if (decodedToken.exp < decodedToken.iat) {
          throw new Error('Token expired')
        }

        const profileRequest = new Request(
          import.meta.env.VITE_APP_API_URL +
            '/profiles' +
            `?filter={"where":{"user_id":"${decodedToken.id}"}}`,
          {
            method: 'GET',
            headers: new Headers({ 'Content-Type': 'application/json' }),
          },
        )

        return fetch(profileRequest)
          .then((response) => {
            if (response.status < 200 || response.status >= 300) {
              throw new Error(response.statusText)
            }

            return response.json()
          })
          .catch((error) => {
            console.error('Fetch request failed:', error)
          })
          .then((permissions) => {
            localStorage.setItem(
              'permissions',
              JSON.stringify({
                isAdmin: permissions[0].isAdmin,
                isEngineer: permissions[0].isEngineer,
                isMethods: permissions[0].isMethods,
                isActive: permissions[0].isActive,
              }),
            )

            localStorage.setItem(
              'auth',
              JSON.stringify({
                ...auth,
                id: decodedToken.id,
                profile_id: permissions[0].id,
                fullName: permissions[0].name,
                email: decodedToken.email,
                exp: decodedToken.exp,
                iat: decodedToken.iat,
              }),
            )
          })
      })
      .catch(() => {
        throw new Error()
      })
  },
  checkError: (error) => {
    if (error) {
      const status = error.status

      if (status === 401 || status === 403) {
        localStorage.removeItem('auth')
        localStorage.removeItem('permissions')

        return Promise.reject()
      }
    }

    // other error code (404, 500, etc): no need to log out
    return Promise.resolve()
  },
  checkAuth: () =>
    localStorage.getItem('auth')
      ? Promise.resolve()
      : Promise.reject({ message: 'login required' }),
  logout: () => {
    localStorage.removeItem('auth')
    localStorage.removeItem('permissions')
    return Promise.resolve()
  },
  getIdentity: () => {
    try {
      const { id, fullName, avatar, profile_id } = JSON.parse(
        localStorage.getItem('auth'),
      )
      return Promise.resolve({ id, fullName, avatar, profile_id })
    } catch (error) {
      return Promise.reject(error)
    }
  },
  getPermissions: () => {
    const role = JSON.parse(localStorage.getItem('permissions'))
    return role ? Promise.resolve(role) : Promise.reject()
  },
}
