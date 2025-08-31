/**
 * RepairBuildingLegend Component
 *
 * A legend table that explains the meaning of status icons used in the building repair system:
 * - Green CheckCircle: Repair completed
 * - Orange RunningWithErrors: Validation pending
 * - Red Dangerous: Repair not completed
 *
 * The component uses Material-UI for the table layout and react-admin's
 * translation system for internationalized text.
 *
 * Usage:
 * <RepairBuildingLegend />
 */

import { Table, TableBody, TableCell, TableRow } from '@mui/material/'
import DangerousIcon from '@mui/icons-material/Dangerous'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import RunningWithErrorsIcon from '@mui/icons-material/RunningWithErrors'
import { useTranslate } from 'react-admin'

export function RepairBuildingLegend() {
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
        </TableRow>
      </TableBody>
    </Table>
  )
}
