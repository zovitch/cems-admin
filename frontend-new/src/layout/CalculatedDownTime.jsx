/**
 * @fileoverview Component that displays calculated downtime statistics for a machine.
 * The component fetches R3 records related to a specific machine and presents the
 * accumulated downtime hours in a table format, organized by year and month.
 *
 * @module CalculatedDownTime
 * @requires react-admin
 * @requires @mui/material
 */

/**
 * Calculates the total downtime hours between R3 date and engineering repair date.
 * If engineering repair date is not available, current date is used.
 *
 * @function calulatedDownTimeHours
 * @param {Object} r3 - The R3 record containing dates
 * @param {string} r3.r3Date - The starting date of the downtime
 * @param {string} [r3.engineeringRepairDate] - The ending date of the downtime (optional)
 * @returns {number} The calculated downtime in hours, rounded up to the nearest hour
 */

/**
 * Component that displays a table of machine downtime hours organized by year and month.
 * The component fetches all R3 records related to the current machine and calculates
 * total downtime hours for each month when the machine was stopped.
 *
 * @function CalulatedDownTime
 * @returns {React.Element|null} A table showing downtime hours by month and year,
 * or LinearProgress during loading, or error message if failed, or null if no machine ID
 */

import { useGetRecordId, useGetManyReference, useTranslate } from 'react-admin'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Box,
  Chip,
  Divider,
  LinearProgress,
} from '@mui/material/'

function calulatedDownTimeHours(r3) {
  const r3Date = new Date(r3.r3Date)
  const endDate = r3.engineeringRepairDate
    ? new Date(r3.engineeringRepairDate)
    : new Date()

  const downtime = Math.abs(endDate - r3Date)

  const downtimeHours = Math.ceil(downtime / (1000 * 60 * 60))

  return downtimeHours
}

export function CalulatedDownTime() {
  const translate = useTranslate()

  const downtimeByMonth = {}

  const currentMachineId = useGetRecordId()

  const {
    data: r3s,
    isLoading,
    error,
  } = useGetManyReference('r3s', {
    target: 'machine_id',
    id: currentMachineId,
  })

  if (!currentMachineId) return null

  if (isLoading) {
    return <LinearProgress />
  }

  if (error) {
    return <span>Error: {error.message}</span>
  }

  r3s.forEach((r3) => {
    const downTime = calulatedDownTimeHours(r3)

    if (r3.machineStopped) {
      const month = new Date(r3.r3Date).getMonth() + 1

      const year = new Date(r3.r3Date).getFullYear()

      if (!downtimeByMonth[year]) {
        downtimeByMonth[year] = {}
      }
      if (!downtimeByMonth[year][month]) {
        downtimeByMonth[year][month] = 0
      }

      downtimeByMonth[year][month] += downTime
    }
  })

  // Get the list of years and months
  const years = Object.keys(downtimeByMonth).sort().reverse()
  const months = Array.from({ length: 12 }, (_, i) => i + 1)

  return (
    <Box
      sx={{
        marginLeft: '1rem',
      }}
    >
      <Divider
        sx={{
          marginBottom: '1rem',
        }}
      >
        <Chip
          label={translate(
            'resources.machines.customFields.calculatedDownTime',
          )}
        />
      </Divider>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Year</TableCell>
            {months.map((month) => (
              <TableCell key={month}>{month}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {years.map((year) => (
            <TableRow key={year}>
              <TableCell>{year}</TableCell>
              {months.map((month) => (
                <TableCell key={month}>
                  {downtimeByMonth[year][month] === 0
                    ? ''
                    : downtimeByMonth[year][month]}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  )
}

// Documentation
