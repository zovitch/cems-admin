/**
 * @file FootnoteRepairCompleted.jsx
 * @description Component that displays footnotes/side notes about completed repairs.
 * This component shows translated notes specifically for repair completion status.
 * It uses the react-admin translation system and Material-UI Typography components
 * to display formatted note headers and content.
 *
 * @requires @mui/material
 * @requires react-admin
 */

import { Typography } from '@mui/material/'
import { useTranslate } from 'react-admin'

export function FootnoteRepairCompleted() {
  const translate = useTranslate()

  return (
    <div>
      <Typography variant='h6'>
        {translate('myroot.sideNotes.notes')}
      </Typography>
      <Typography variant='body2'>
        {translate('myroot.sideNotes.noteR3Completed')}
      </Typography>
    </div>
  )
}
