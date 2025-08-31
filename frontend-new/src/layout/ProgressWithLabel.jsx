/**
 * @fileoverview A customizable circular progress component with an optional label.
 *
 * This component renders a Material UI CircularProgress with a percentage label
 * inside, and an optional text label next to it. When marked as completed,
 * it displays a check mark icon instead of the progress circle.
 *
 * @component ProgressWithLabel
 * @example
 * // Basic usage
 * <ProgressWithLabel value={75} />
 *
 * // With a label
 * <ProgressWithLabel value={75} name="Uploading..." />
 *
 * // Completed state
 * <ProgressWithLabel value={100} name="Upload complete" fxrCompleted={true} />
 */
// ProgressWithLabel.jsx
import PropTypes from 'prop-types'
import { CircularProgress, Box, Typography } from '@mui/material'
import CheckCircle from '@mui/icons-material/CheckCircle'

// value should be an integer from 0 to 100
export function ProgressWithLabel({ value, name, fxrCompleted }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
      }}
    >
      <Box sx={{ position: 'relative', display: 'flex' }}>
        {fxrCompleted ? (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 35, // Same width as CircularProgress
              height: 35, // Same height as CircularProgress
            }}
          >
            {' '}
            <CheckCircle color='success' />
          </Box>
        ) : (
          <>
            <CircularProgress variant='determinate' value={value} size={35} />
            <Box
              sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                position: 'absolute',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Typography variant='caption'>{value}%</Typography>
            </Box>
          </>
        )}
      </Box>
      {name && (
        <Typography
          variant='caption'
          sx={{
            marginLeft: 1,
          }}
        >
          {name}
        </Typography>
      )}
    </Box>
  )
}

ProgressWithLabel.propTypes = {
  value: PropTypes.number.isRequired,
  name: PropTypes.string,
  fxrCompleted: PropTypes.bool,
}
