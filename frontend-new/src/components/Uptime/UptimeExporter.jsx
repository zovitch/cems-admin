/**
 * UptimeExporter Component
 *
 * A utility component for exporting machine uptime records to CSV format.
 * Features include:
 * - Comprehensive data export with machine details
 * - Calculation of period-specific metrics:
 *   - Uptime during period
 *   - Pieces produced during period
 * - Data transformation for better readability
 * - BOM character handling for proper CSV encoding
 * - Flattening of nested uptime entries
 * - Error handling for export failures
 *
 * The exporter creates a detailed CSV with both cumulative and
 * period-specific uptime and production data.
 *
 * @component
 */

import { downloadCSV } from 'react-admin'

import jsonExport from 'jsonexport/dist'

export const UptimeExporter = (records, fetchRelatedRecords) => {
  const BOM = '\uFEFF'

  fetchRelatedRecords(records, 'machine_id', 'machines').then((machines) => {
    const data = records.map((record) => {
      const { uptime } = record

      const uptimeEntries = uptime.map((entry, entryIndex) => {
        const nextEntry = uptime[entryIndex + 1] // Get the following entry

        return {
          machineNumber:
            record.machine_id && `${machines[record.machine_id].machineNumber}`,
          designationCN:
            record.machine_id && `${machines[record.machine_id].designationCN}`,
          designation:
            record.machine_id && `${machines[record.machine_id].designation}`,
          timestamp: entry && entry.timestamp,
          cumulatedHours: entry && entry.hours,
          cumulatedPieces: entry && entry.pieces,
          nextTimestamp: nextEntry ? nextEntry.timestamp : '', // Next timestamp if available
          nextHours: nextEntry ? nextEntry.hours : '', // Next hours if available
          nextPieces: nextEntry ? nextEntry.pieces : '', // Next pieces if available
          uptimeDuringPeriod: nextEntry ? nextEntry.hours - entry.hours : '', // Uptime during the period
          piecesDuringPeriod: nextEntry ? nextEntry.pieces - entry.pieces : '', // Pieces during the period
        }
      })

      return uptimeEntries
    })

    // Flatten the array of arrays into a single array
    const flattenedData = data.reduce((acc, entries) => acc.concat(entries), [])

    return jsonExport(
      flattenedData,

      (err, csv) => {
        downloadCSV(`${BOM} ${csv}`, 'Uptimes')
        if (err) {
          console.log('Error trying to export list')
        }
      },
    )
  })
}
