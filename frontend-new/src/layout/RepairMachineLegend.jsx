/**
 * RepairMachineLegend Component
 *
 * A legend component that displays the meaning of different status icons used in the repair machine interface.
 *
 * Displays a table with the following statuses:
 * - Green CheckCircle: Repair completed
 * - Orange RunningWithErrors: Validation pending
 * - Red Dangerous: Repair not completed
 * - Orange PanTool: Machine stopped
 *
 * Uses the react-admin translation system for internationalization.
 *
 * @component
 * @example
 * return <RepairMachineLegend />
 */
import { useTranslate } from 'react-admin'

import { Table, TableBody, TableCell, TableRow } from '@mui/material/'
import DangerousIcon from '@mui/icons-material/Dangerous'
import PanToolIcon from '@mui/icons-material/PanTool'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import RunningWithErrorsIcon from '@mui/icons-material/RunningWithErrors'

export function RepairMachineLegend() {
  const translate = useTranslate()

  return (
    <Table
      sx={{
        backgroundColor: 'ghostwhite',
      }}
    >
      <TableBody>
        <TableRow>
          <TableCell>
            <CheckCircleIcon
              style={{
                color: 'green',
                fontSize: '1rem',
              }}
            />
          </TableCell>
          <TableCell style={{ fontSize: 'small' }}>
            {translate('myroot.sideNotes.repairCompleted')}
          </TableCell>
          <TableCell>
            <RunningWithErrorsIcon
              style={{
                color: 'orange',
                fontSize: '1rem',
              }}
            />
          </TableCell>
          <TableCell style={{ fontSize: 'small' }}>
            {translate('myroot.sideNotes.validationPending')}
          </TableCell>
          <TableCell>
            <DangerousIcon
              style={{
                color: 'red',
                fontSize: '1rem',
              }}
            />
          </TableCell>
          <TableCell style={{ fontSize: 'small' }}>
            {translate('myroot.sideNotes.repairNotCompleted')}
          </TableCell>
          <TableCell>
            <PanToolIcon
              style={{
                color: 'orange',
                fontSize: '1rem',
              }}
            />
          </TableCell>
          <TableCell style={{ fontSize: 'small' }}>
            {translate('myroot.sideNotes.machineStopped')}
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}
