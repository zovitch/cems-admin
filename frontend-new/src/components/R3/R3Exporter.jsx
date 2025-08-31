/**
 * R3Exporter Component
 *
 * A utility component for exporting R3 repair records to CSV format.
 * Features include:
 * - Comprehensive data export with related records:
 *   - Failure codes and descriptions
 *   - Repair codes and descriptions
 *   - Analysis codes and descriptions
 *   - Applicant and engineer information
 *   - Machine details and status
 * - Automatic repair time calculation
 * - BOM character handling for proper CSV encoding
 * - Custom field ordering and headers
 * - Data transformation and merging from multiple sources
 * - Proper handling of null/undefined values
 * - Error logging for export failures
 *
 * @component
 */

import { downloadCSV } from 'react-admin'

import jsonExport from 'jsonexport/dist'

export const R3Exporter = (records, fetchRelatedRecords) => {
  const BOM = '\uFEFF'
  fetchRelatedRecords(records, 'failureCode_id', 'failurecodes')
    .then((failurecodes) => {
      const data = records.map((record) => ({
        // ...record,
        failurecode:
          record.failureCode_id &&
          `${failurecodes[record.failureCode_id].code} - ${
            failurecodes[record.failureCode_id].name
          }`,
      }))

      return data
    })
    .then((data) => {
      fetchRelatedRecords(records, 'repairCode_id', 'repaircodes')
        .then((repaircodes) => {
          const data2 = records.map((record) => ({
            // ...record,
            repaircode:
              record.repairCode_id &&
              `${repaircodes[record.repairCode_id].code} - ${
                repaircodes[record.repairCode_id].name
              }`,
          }))

          // merge data and data2
          for (let i = 0; i < data.length; i++) {
            data[i].repaircode = data2[i].repaircode
          }

          return data
        })
        .then((data) => {
          fetchRelatedRecords(records, 'analysisCode', 'analysiscodes')
            .then((analysiscodes) => {
              const data2 = records.map((record) => ({
                // ...record,
                analysiscode:
                  record.analysisCode_id &&
                  `${analysiscodes[record.analysisCode_id].code} - ${
                    analysiscodes[record.analysisCode_id].name
                  }`,
              }))

              // merge data
              for (let i = 0; i < data.length; i++) {
                data[i].analysiscode = data2[i].analysiscode
              }
              return data
            })
            .then((data) => {
              fetchRelatedRecords(records, 'applicant_id', 'profiles')
                .then((profiles) => {
                  const data2 = records.map((record) => ({
                    // ...record,
                    applicant:
                      record.applicant_id &&
                      `${profiles[record.applicant_id].name}`,
                  }))

                  // merge data
                  for (let i = 0; i < data.length; i++) {
                    data[i].applicant = data2[i].applicant
                  }
                  return data
                })
                .then((data) => {
                  fetchRelatedRecords(records, 'repairEngineer_id', 'profiles')
                    .then((profiles) => {
                      const data2 = records.map((record) => ({
                        // ...record,
                        repairEngineer:
                          record.repairEngineer_id &&
                          `${profiles[record.repairEngineer_id].name}`,
                      }))

                      // merge data
                      for (let i = 0; i < data.length; i++) {
                        data[i].repairEngineer = data2[i].repairEngineer
                      }
                      return data
                    })

                    .then((data) => {
                      fetchRelatedRecords(
                        records,
                        'machine_id',
                        'machines',
                      ).then((machines) => {
                        const data2 = records.map((record) => ({
                          // ...record,
                          r3Number: record.r3Number,
                          r3Date: record.r3Date,
                          machineNumber:
                            machines[record.machine_id].machineNumber,
                          designation: machines[record.machine_id].designation,
                          designationCN:
                            machines[record.machine_id].designationCN,
                          failureExplanation: record.failureExplanation,
                          machineStopped: record.machineStopped,
                          estimatedRepairTime: record.estimatedRepairTime,
                          repairExplanation: record.repairExplanation,
                          maintenanceOilWaste: record.maintenanceOilWaste,
                          maintenancePlasticAndMetalWaste:
                            record.maintenancePlasticAndMetalWaste,
                          maintenanceSpareParts: record.maintenanceSpareParts,
                          analysisExplanation: record.analysisExplanation,
                          engineeringRepairDate: record.engineeringRepairDate,
                          applicantValidationDate:
                            record.applicantValidationDate,
                          engCompleted: record.engCompleted,
                          r3Completed: record.r3Completed,
                          remark: record.remark,
                          machineOnline:
                            machines[record.machine_id].machineOnline,
                        }))

                        // merge data
                        for (let i = 0; i < data2.length; i++) {
                          data2[i].failurecode = data[i].failurecode
                          data2[i].repaircode = data[i].repaircode
                          data2[i].analysiscode = data[i].analysiscode
                          data2[i].applicant = data[i].applicant
                          data2[i].repairEngineer = data[i].repairEngineer
                        }

                        // calculate the repair time
                        for (let i = 0; i < data2.length; i++) {
                          if (data2[i].machineStopped) {
                            const date1 = new Date(data2[i].r3Date)
                            // date2 = engineeringRepairDate or today is engineeringRepairDate is null

                            const date2 = data2[i].engineeringRepairDate
                              ? new Date(data2[i].engineeringRepairDate)
                              : new Date()

                            const diffTime = Math.abs(date2 - date1)

                            const diffHours = Math.ceil(
                              diffTime / (1000 * 60 * 60),
                            )
                            data2[i].repairTime = diffHours
                          } else {
                            data2[i].repairTime = 0
                          }
                        }

                        return jsonExport(
                          data2,
                          {
                            headers: [
                              'r3Number',
                              'r3Date',
                              'machineNumber',
                              'designation',
                              'designationCN',
                              'applicant',
                              'failurecode',
                              'failureExplanation',
                              'machineStopped',
                              'repairEngineer',
                              'estimatedRepairTime',
                              'repaircode',
                              'repairExplanation',
                              'maintenanceOilWaste',
                              'maintenancePlasticAndMetalWaste',
                              'maintenanceSpareParts',
                              'analysiscode',
                              'analysisExplanation',
                              'engineeringRepairDate',
                              'applicantValidationDate',
                              'engCompleted',
                              'r3Completed',
                              'remark',
                              'repairTime',
                              'machineOnline',
                            ],
                          },

                          (err, csv) => {
                            downloadCSV(`${BOM} ${csv}`, 'R3s')
                            if (err) {
                              console.log('Error trying to export list')
                            }
                          },
                        )
                      })
                    })
                })
            })
        })
    })
}
