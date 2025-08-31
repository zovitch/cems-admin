/**
 * RepairDuration component that calculates and displays the time elapsed since a repair began.
 *
 * This component calculates the repair duration based on starting date (r3Date or applicationDate)
 * and ending date (engineeringRepairDate or current date). The duration is displayed in days if
 * longer than 24 hours, otherwise in hours.
 *
 * The component uses WithRecord from react-admin to access the current record's data and only
 * displays the repair duration if:
 * - The machine is stopped (machineStopped is true) OR
 * - The R3 number is not available (r3Number is falsy, indicating a building repair)
 *
 * @returns {JSX.Element} A TextField component displaying the repair duration in the appropriate unit,
 *                        or null if conditions for display are not met
 *
 * @example
 * <RepairDuration />
 *
 * @requires react-admin
 */
import { TextField, WithRecord, useTranslate } from 'react-admin'

export function RepairDuration() {
  const translate = useTranslate()
  return (
    <WithRecord
      render={(record) => {
        const today = new Date()
        const startingDate = record.r3Date
          ? new Date(record.r3Date)
          : new Date(record.applicationDate)
        const engineeringRepairDate = record.engineeringRepairDate
          ? new Date(record.engineeringRepairDate)
          : today

        const repairDuration = Math.abs(engineeringRepairDate - startingDate)

        const repairDurationHours = Math.ceil(repairDuration / (1000 * 60 * 60))
        const repairDurationDays = Math.ceil(
          repairDuration / (1000 * 60 * 60 * 24),
        )

        return (
          // display repair duration only if the machine is stopped or the R3 number is not available (which is a building repair)
          (record.machineStopped || !record.r3Number) &&
          (repairDurationHours > 24 ? (
            <TextField
              source='engineeringRepairDate'
              record={{
                engineeringRepairDate: repairDurationDays
                  ? repairDurationDays +
                    ' ' +
                    translate(`myroot.units.daysUnit`)
                  : '',
              }}
            />
          ) : (
            <TextField
              source='engineeringRepairDate'
              record={{
                engineeringRepairDate: repairDurationHours
                  ? repairDurationHours +
                    ' ' +
                    translate(`myroot.units.hoursUnit`)
                  : '',
              }}
            />
          ))
        )
      }}
    />
  )
}
