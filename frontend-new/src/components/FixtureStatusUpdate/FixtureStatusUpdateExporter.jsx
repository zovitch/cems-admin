/**
 * Exports fixture status update records to a CSV file.
 *
 * This function takes fixture status update records, fetches related fixture and status data,
 * transforms the records into a format suitable for CSV export, and then downloads the file.
 * The CSV includes a BOM (Byte Order Mark) to ensure proper character encoding.
 *
 * @param {Array} records - The fixture status update records to export
 * @param {Function} fetchRelatedRecords - Function to fetch related records from other resources
 *
 * The exported CSV contains the following columns:
 * - fixtureRequest: Combined fixture number and name
 * - fxrStatus: The original status code and name
 * - fxrNewStatus: The new status code and name
 * - timestamp: The formatted date of the status update
 *
 * @returns {void} Triggers a CSV download in the browser
 */
import { downloadCSV } from 'react-admin'

import jsonExport from 'jsonexport/dist'

export const FixtureStatusUpdateExporter = (records, fetchRelatedRecords) => {
  const BOM = '\uFEFF'
  fetchRelatedRecords(records, 'fxr_id', 'fixtures').then((fixtures) => {
    fetchRelatedRecords(records, 'fxrStatus_id', 'fixture-statuses').then(
      (statuses) => {
        fetchRelatedRecords(
          records,
          'fxrNewStatus_id',
          'fixture-statuses',
        ).then((newStatuses) => {
          const data = records.map((record) => ({
            // ...record,
            fixtureRequest:
              record.fxr_id &&
              `${fixtures[record.fxr_id].fxrNumber} - ${
                fixtures[record.fxr_id].fixtureName
              }`,
            fxrStatus:
              record.fxrStatus_id &&
              `${String(statuses[record.fxrStatus_id].code).padStart(
                3,
                '0',
              )} - ${statuses[record.fxrStatus_id].name}`,
            fxrNewStatus:
              record.fxrNewStatus_id &&
              `${String(newStatuses[record.fxrNewStatus_id].code).padStart(
                3,
                '0',
              )} - ${newStatuses[record.fxrNewStatus_id].name}`,
            timestamp: new Date(record.timestamp).toLocaleDateString('en-CA'),
          }))

          return jsonExport(
            data,
            {
              headers: [
                'fixtureRequest',
                'fxrStatus',
                'fxrNewStatus',
                'timestamp',
              ],
              rowDelimiter: ',',
              textDelimiter: '"',
            },
            (err, csv) => {
              downloadCSV(`${BOM} ${csv}`, 'fixture-status')
              if (err) {
                console.error(err)
              }
            },
          )
        })
      },
    )
  })
}
