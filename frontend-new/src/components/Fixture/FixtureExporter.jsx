/**
 * @module FixtureExporter
 * @description Exports fixture records to a CSV file with related data from multiple sources
 *
 * @function FixtureExporter
 * @param {Array} records - The fixture records to export
 * @param {Function} fetchRelatedRecords - Function to fetch related records from other resources
 *
 * @description
 * This function exports fixture records to a CSV file with the following workflow:
 * 1. Fetches related fixture statuses
 * 2. Fetches related applicant profiles
 * 3. Fetches related manufacturer/supplier information
 * 4. Enriches the data with calculated fields:
 *    - timeToComplete: days between application date and delivery date
 *    - timeToEstimatedDelivery: days between application date and estimated delivery date
 *    - timeToExpectedDelivery: days between application date and expected date
 * 5. Exports the enriched data as a CSV file with BOM (Byte Order Mark) for UTF-8 encoding
 *
 * The exported CSV includes fields such as fixture number, status, dates, applicant information,
 * fixture details, and supplier information.
 */
import { downloadCSV } from 'react-admin'

import jsonExport from 'jsonexport/dist'

export const FixtureExporter = (records, fetchRelatedRecords) => {
  const BOM = '\uFEFF'
  fetchRelatedRecords(records, 'fixtureStatus_id', 'fixture-statuses')
    .then((fixtureStatus) => {
      const data = records.map((record) => ({
        // ...record,
        fixtureStatus:
          record.fixtureStatus_id && fixtureStatus[record.fixtureStatus_id]
            ? `${fixtureStatus[record.fixtureStatus_id].code} - ${
                fixtureStatus[record.fixtureStatus_id].name
              }`
            : undefined,
      }))

      return data
    })

    .then((data) => {
      fetchRelatedRecords(records, 'applicant_id', 'profiles')
        .then((profiles) => {
          const data2 = records.map((record) => ({
            // ...record,
            applicant:
              record.applicant_id && profiles[record.applicant_id]
                ? `${profiles[record.applicant_id].name}`
                : undefined,
          }))

          // merge data
          for (let i = 0; i < data.length; i++) {
            data[i].applicant = data2[i].applicant
          }
          return data
        })

        .then((data) => {
          fetchRelatedRecords(records, 'supplier_id', 'manufacturers').then(
            (manufacturers) => {
              const data2 = records.map((record) => ({
                // ...record,
                fxrNumber: record?.fxrNumber || '',
                applicationDate: record?.applicationDate || '',
                expectedDate: record?.expectedDate || '',
                purchaseETA: record?.purchaseETA || '',
                estimatedDeliveryDate: record?.estimatedDeliveryDate || '',
                deliveryDate: record?.deliveryDate || '',
                applicantDepartment: record?.applicantDepartment || '',
                purpose: record?.purpose || '',
                stECRNnumber: record?.stECRNnumber || '',
                investmentNumber: record?.investmentNumber || '',
                trackingNumber: record?.trackingNumber || '',
                quantityOfFixture: record?.quantityOfFixture || '',
                fixtureName: record?.fixtureName || '',
                fixtureDrawingNumber: record?.fixtureDrawingNumber || '',
                supplier: manufacturers[record?.supplier_id]?.name || '',
                supplierCN: manufacturers[record?.supplier_id]?.nameCN || '',
              }))
              // merge data
              for (let i = 0; i < data2.length; i++) {
                data2[i].fixtureStatus = data[i].fixtureStatus
                data2[i].applicant = data[i].applicant
              }

              // calculate the timeToComplete to complete a fixture from application date until delivery date
              // only if both dates are available
              for (let i = 0; i < data2.length; i++) {
                if (data2[i].deliveryDate && data2[i].applicationDate) {
                  const deliveryDate = new Date(data2[i].deliveryDate)
                  const applicationDate = new Date(data2[i].applicationDate)
                  const timeToComplete = deliveryDate - applicationDate
                  const daysToComplete = timeToComplete / (1000 * 3600 * 24)
                  data2[i].timeToComplete = daysToComplete
                }
              }

              // calculate the timeToEstimatedDelivery from application date until estimated delivery date
              // only if both dates are available
              for (let i = 0; i < data2.length; i++) {
                if (
                  data2[i].estimatedDeliveryDate &&
                  data2[i].applicationDate
                ) {
                  const estimatedDeliveryDate = new Date(
                    data2[i].estimatedDeliveryDate,
                  )
                  const applicationDate = new Date(data2[i].applicationDate)
                  const timeToExpected = estimatedDeliveryDate - applicationDate
                  const daysToEstimaated = timeToExpected / (1000 * 3600 * 24)
                  data2[i].timeToEstimatedDelivery = daysToEstimaated
                }
              }

              // calculate the timeToExpectedDelivery between application date expected date
              // only if both dates are available
              for (let i = 0; i < data2.length; i++) {
                if (data2[i].expectedDate && data2[i].applicationDate) {
                  const expectedDate = new Date(data2[i].expectedDate)
                  const applicationDate = new Date(data2[i].applicationDate)
                  const timeToExpectedDelivery = expectedDate - applicationDate
                  const daysToExpectedDelivery =
                    timeToExpectedDelivery / (1000 * 3600 * 24)
                  data2[i].timeToExpectedDelivery = daysToExpectedDelivery
                }
              }

              return jsonExport(
                data2,
                {
                  headers: [
                    'fxrNumber',
                    'fixtureStatus',
                    'applicationDate',
                    'expectedDate',
                    'purchaseETA',
                    'estimatedDeliveryDate',
                    'deliveryDate',
                    'applicant',
                    'applicantDepartment',
                    'purpose',
                    'stECRNnumber',
                    'investmentNumber',
                    'trackingNumber',
                    'quantityOfFixture',
                    'fixtureName',
                    'fixtureDrawingNumber',
                    'supplier',
                    'supplierCN',
                  ],
                },

                (err, csv) => {
                  downloadCSV(`${BOM} ${csv}`, 'Fixtures')
                  if (err) {
                    console.log('Error trying to export list')
                  }
                },
              )
            },
          )
        })
    })
}
