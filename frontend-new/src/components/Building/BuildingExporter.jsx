/**
 * Exports building repair records to a CSV file with related information.
 *
 * This function fetches related applicant and repair engineer profiles,
 * transforms the data by adding calculated time metrics (repair duration,
 * expected vs. actual repair time, expected vs. application time), and
 * generates a downloadable CSV file with the specified columns.
 *
 * @function BuildingExporter
 * @param {Array} records - The building repair records to export
 * @param {Function} fetchRelatedRecords - Function to fetch related records from other resources
 *                                        Should have signature (records, foreignKey, resource) => Promise
 * @returns {void} Triggers a CSV download with the building repair information
 */
import { downloadCSV } from 'react-admin'

import jsonExport from 'jsonexport/dist'

export const BuildingExporter = (records, fetchRelatedRecords) => {
  const BOM = '\uFEFF'
  fetchRelatedRecords(records, 'applicant_id', 'profiles')
    .then((profiles) => {
      const data = records.map((record) => ({
        // ...record,
        applicant:
          record.applicant_id && `${profiles[record.applicant_id].name}`,
      }))

      return data
    })
    .then((data) => {
      fetchRelatedRecords(records, 'repairEngineer_id', 'profiles').then(
        (profiles) => {
          const data2 = records.map((record) => ({
            // ...record,
            repairEngineer:
              record.repairEngineer_id &&
              `${profiles[record.repairEngineer_id].name}`,
            applicationDate: record.applicationDate,
            problemExplanation: record.problemExplanation,
            requirement: record.requirement,
            reason: record.reason,
            expectedDate: record.expectedDate,
            engineeringOpinion: record.engineeringOpinion,
            estimatedRepairTime: record.estimatedRepairTime,
            repairExplanation: record.repairExplanation,
            engineeringRepairDate: record.engineeringRepairDate,
            applicantValidationDate: record.applicantValidationDate,
            interventionCompleted: record.interventionCompleted,
            remark: record.remark,
          }))

          // merge data and data2
          for (let i = 0; i < data.length; i++) {
            // data2[i].repairEngineer = data[i].repairEngineer
            data2[i].applicant = data[i].applicant
          }

          // calculate the repair time
          for (let i = 0; i < data2.length; i++) {
            if (data2[i].engineeringRepairDate && data2[i].applicationDate) {
              const startingDate = new Date(data2[i].applicationDate)
              const endingDate = data2[i].engineeringRepairDate
                ? new Date(data2[i].engineeringRepairDate)
                : new Date()

              const diffTime = Math.abs(endingDate - startingDate)

              const diffHours = Math.ceil(diffTime / (1000 * 60 * 60))

              data2[i].repairTime = diffHours
            } else {
              data2[i].repairTime = 0
            }
          }

          // Calculate the time between expetedDate and engineeringRepairDate
          for (let i = 0; i < data2.length; i++) {
            if (data2[i].expectedDate && data2[i].engineeringRepairDate) {
              const startingDate = new Date(data2[i].expectedDate)
              const endingDate = data2[i].engineeringRepairDate
                ? new Date(data2[i].engineeringRepairDate)
                : new Date()

              const diffTime = Math.abs(endingDate - startingDate)

              const diffHours = Math.ceil(diffTime / (1000 * 60 * 60))

              data2[i].expectedVSrepairedTime = diffHours
            } else {
              data2[i].expectedVSrepairedTime = 0
            }
          }

          // Calculate the time between expetedDate and applicationDate
          for (let i = 0; i < data2.length; i++) {
            if (data2[i].expectedDate && data2[i].applicationDate) {
              const startingDate = new Date(data2[i].expectedDate)
              const endingDate = new Date(data2[i].applicationDate)

              const diffTime = Math.abs(endingDate - startingDate)
              const diffHours = Math.ceil(diffTime / (1000 * 60 * 60))

              data2[i].expectedVSapplicationTime = diffHours
            } else {
              data2[i].expectedVSapplicationTime = 0
            }
          }

          return jsonExport(
            data2,
            {
              headers: [
                'applicant',
                'applicationDate',
                'problemExplanation',
                'requirement',
                'reason',
                'expectedDate',
                'repairEngineer',
                'engineeringOpinion',
                'estimatedRepairTime',
                'repairExplanation',
                'engineeringRepairDate',
                'applicantValidationDate',
                'repairTime',
                'expectedVSapplicationTime',
                'expectedVSrepairedTime',
                'interventionCompleted',
                'remark',
              ],
            },
            (err, csv) => {
              downloadCSV(`${BOM}${csv}`, 'BuildingRepairs')
              if (err) console.log('Error trying to export BuildingRepairs')
            },
          )
        },
      )
    })
}
