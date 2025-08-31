/**
 * @fileoverview Custom theme configuration for the CEMS Admin application.
 *
 * This module exports a custom theme object that extends React Admin's default theme.
 * It defines a custom color palette with CEMS brand colors and custom component styles.
 *
 * @module cemsTheme
 *
 * @property {Object} palette - Custom color definitions
 * @property {Object} palette.primary - Primary color (burgundy #862648)
 * @property {Object} palette.secondary - Secondary color (dark gray #343a40)
 * @property {Object} palette.accent - Accent color (yellow rgb(255, 221, 0))
 * @property {Object} palette.white - White color (#FFFFFF)
 *
 * @property {Object} components - Component style overrides
 * @property {Object} components.MuiAppBar - Adds a yellow bottom border to the app bar
 * @property {Object} components.RaMenuItemLink - Custom styling for menu items with yellow accent for active items
 */
import { defaultTheme } from 'react-admin'

export const cemsTheme = {
  ...defaultTheme,
  palette: {
    primary: {
      main: '#862648',
    },
    secondary: {
      main: '#343a40',
    },
    accent: {
      main: 'rgb(255, 221, 0)',
    },
    white: {
      main: '#FFFFFF',
    },
  },
  components: {
    ...defaultTheme.components,
    MuiAppBar: {
      styleOverrides: {
        root: {
          borderBottom: '3px solid rgb(255, 221, 0)',
        },
      },
    },

    RaMenuItemLink: {
      styleOverrides: {
        root: {
          // invisible border when not active, to avoid position flashs
          borderLeft: '3px solid transparent',
          '&.RaMenuItemLink-active': {
            borderLeft: '4px solid rgb(255, 221, 0)',
            backgroundColor: 'rgba(255, 221, 0,0.15)',
            borderRadius: '0  5px 5px 0 ',
          },
        },
      },
    },
  },
}
