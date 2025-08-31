/**
 * RepairStatus Component
 *
 * This component visualizes the status of a repair through icons and text.
 * It integrates with react-admin's record context and displays different visual
 * indicators based on the repair's state.
 *
 * Status States:
 * - Completed: Green checkmark icon (when r3Completed or interventionCompleted is true)
 * - In-progress: Orange warning icon with time elapsed since repair started (when engineeringRepairDate exists)
 * - Machine Stopped: Orange hand icon and red danger icon (when machineStopped is true)
 * - Pending/Issue: Red danger icon (default state)
 *
 * The component automatically calculates the time elapsed since the engineering repair
 * date and displays it in either hours (if less than 24) or days.
 *
 * Uses react-admin's WithRecord to access the current record data and useTranslate for
 * internationalization of time units.
 *
 * @returns {JSX.Element} A React component displaying repair status
 */
import { TextField, WithRecord, useTranslate } from 'react-admin'

import DangerousIcon from '@mui/icons-material/Dangerous'
import PanToolIcon from '@mui/icons-material/PanTool'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import RunningWithErrorsIcon from '@mui/icons-material/RunningWithErrors'

export function RepairStatus() {
  const translate = useTranslate()
  return (
    <WithRecord
      render={(record) => {
        const today = new Date()
        const engineeringRepairDate = record.engineeringRepairDate
          ? new Date(record.engineeringRepairDate)
          : today

        const validationDuration = Math.abs(today - engineeringRepairDate)
        const validationDurationDays = Math.ceil(
          validationDuration / (1000 * 60 * 60 * 24),
        )
        const validationDurationHours = Math.ceil(
          validationDuration / (1000 * 60 * 60),
        )

        // r3Completed comes R3 data and interventionCompleted comes from the Building data
        const completed = record.r3Completed
          ? record.r3Completed
          : record.interventionCompleted

        return completed ? (
          <CheckCircleIcon
            style={{
              fontSize: '1rem',
              color: 'green',
            }}
          />
        ) : record.engineeringRepairDate ? ( //FIXED - Boolean() is redundant
          <>
            <RunningWithErrorsIcon
              style={{
                color: 'orange',
                fontSize: '1rem',
              }}
            />{' '}
            {validationDurationHours > 24 ? (
              <TextField
                source='engineeringRepairDate'
                record={{
                  engineeringRepairDate: validationDurationDays
                    ? validationDurationDays +
                      ' ' +
                      translate(`myroot.units.daysUnit`)
                    : '',
                }}
              />
            ) : (
              <TextField
                source='engineeringRepairDate'
                record={{
                  engineeringRepairDate: validationDurationHours
                    ? validationDurationHours +
                      ' ' +
                      translate(`myroot.units.hoursUnit`)
                    : '',
                }}
              />
            )}
          </>
        ) : record.machineStopped ? (
          <>
            <PanToolIcon
              style={{
                color: 'orange',
                fontSize: '1rem',
              }}
            />
            <DangerousIcon
              style={{
                color: 'red',
                fontSize: '1rem',
              }}
            />
          </>
        ) : (
          <>
            <DangerousIcon
              style={{
                color: 'red',
                fontSize: '1rem',
              }}
            />
          </>
        )
      }}
    />
  )
}
