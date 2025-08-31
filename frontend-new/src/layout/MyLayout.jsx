/**
 * Custom Layout component for the React Admin application.
 *
 * This file exports the MyLayout component which wraps the standard
 * React Admin Layout with a custom AppBar. It allows for consistent
 * UI presentation across the application.
 *
 * The commented ReactQueryDevtools can be uncommented during
 * development to help debug data fetching.
 *
 * @module MyLayout
 */

import { Layout } from 'react-admin'
import { MyAppBar } from './MyAppBar'
// import { ReactQueryDevtools } from 'react-query/devtools';

export const MyLayout = (props) => (
  <>
    <Layout {...props} appBar={MyAppBar} />
    {/* <ReactQueryDevtools initialIsOpen={false} /> */}
  </>
)
