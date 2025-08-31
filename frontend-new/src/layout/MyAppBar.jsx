/**
 * @fileoverview Custom AppBar component for the CEMS admin interface
 *
 * This file contains the implementation of a custom AppBar for the React Admin application.
 * It includes language selection functionality and custom navigation buttons for creating
 * new resources (R3s and Buildings).
 *
 * The MyAppBar component extends React Admin's AppBar with additional functionality
 * while maintaining the standard features like loading indicator and theme toggling.
 */

// in src/layout/MyAppBar.jsx
import {
  AppBar,
  LocalesMenuButton,
  // ToggleThemeButton,
  LoadingIndicator,
  TitlePortal,
  Button,
} from 'react-admin'

import { Link } from 'react-router-dom'
import AddCircleIcon from '@mui/icons-material/AddCircle'

import { IconButton } from '@mui/material'

const CreateR3Button = () => (
  <IconButton color='inherit'>
    <Button
      component={Link}
      to='/r3s/create'
      label='myroot.myappbar.createR3'
      // color='white'
      variant='contained'
      startIcon={<AddCircleIcon />}
      sx={{
        marginInlineEnd: '1em',
      }}
    ></Button>
  </IconButton>
)

const CreateBuildingButton = () => (
  <IconButton color='inherit'>
    <Button
      component={Link}
      to='/buildings/create'
      label='myroot.myappbar.createBuilding'
      color='white'
      variant='outlined'
      startIcon={<AddCircleIcon />}
      sx={{
        marginInlineEnd: '1em',
      }}
    ></Button>
  </IconButton>
)

export const MyAppBar = () => (
  <AppBar
    toolbar={
      <>
        <LocalesMenuButton
          languages={[
            { locale: 'en', name: 'English' },
            { locale: 'fr', name: 'Français' },
            { locale: 'cn', name: '中文' },
          ]}
        />
        {/* <ToggleThemeButton /> */}
        <LoadingIndicator />
      </>
    }
  >
    <TitlePortal />
    <CreateR3Button />
    <CreateBuildingButton />
  </AppBar>
)
