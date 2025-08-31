/**
 * @fileoverview Fixture List component for displaying and managing fixtures in a tabular format.
 *
 * This component provides a comprehensive interface for viewing and filtering fixtures, including:
 * - Filtering by completion status, fixture status, FXR number, applicant, and methods engineer
 * - Displaying fixture details like status, expected date, priority, purchase ETA, etc.
 * - Conditional rendering based on user permissions
 * - Export functionality via FixtureExporter
 *
 * @module FixtureList
 * @requires react-admin - For UI components and data handling
 * @requires @mui/material - For styling components
 * @requires @mui/icons-material/PriorityHigh - For priority icon
 * @requires prop-types - For type checking
 * @requires filterToQuery - Helper function for filtering
 * @requires ProgressWithLabel - Custom component for displaying progress
 * @requires FixtureExporter - Custom component for exporting fixture data
 *
 * @component
 * @example
 * import FixtureList from './components/Fixture/FixtureList';
 *
 * // In a router or parent component
 * <Route path="/fixtures" element={<FixtureList />} />
 */
import {
  // BooleanField,
  // ChipField,
  // NumberField,
  AutocompleteInput,
  ChipField,
  Datagrid,
  DateField,
  FunctionField,
  // FunctionField,
  List,
  Loading,
  ReferenceField,
  ReferenceInput,
  SearchInput,
  SelectInput,
  ShowButton,
  TextField,
  WithRecord,
  // WrapperField,
  usePermissions,
  useTranslate,
} from 'react-admin'
// import { FixtureStatusFilterSidebar } from '../../layout/FixtureStatusFilterSidebar'
import { Chip } from '@mui/material'
import PriorityHighIcon from '@mui/icons-material/PriorityHigh'

import PropTypes from 'prop-types'

import { filterToQuery } from '../../layout/filterToQuery'
import { ProgressWithLabel } from '../../layout/ProgressWithLabel'
import { FixtureExporter } from './FixtureExporter'

const QuickFilter = ({ label }) => {
  const translate = useTranslate()
  return <Chip sx={{ marginBottom: 1 }} label={translate(label)} />
}

const fixtureFilter = [
  <QuickFilter
    key={1}
    label='resources.fixtures.customFields.fxtNotCompleted'
    source='fxrCompleted'
    defaultValue={false}
  />,

  <ReferenceInput
    key='fixtureStatus_id'
    source='fixtureStatus_id'
    reference='fixture-statuses'
    sort={{ field: 'fxrNumber', order: 'DESC' }}
  >
    <SelectInput optionText={(record) => `${record.code}% ${record.name}`} />
  </ReferenceInput>,

  <SearchInput
    alwaysOn
    key='fxrNumber'
    source='fxrNumber'
    placeholder='FXR Number'
  />,
  <ReferenceInput
    key='applicant_id'
    source='applicant_id'
    reference='profiles'
    // sort={{ field: 'name', order: 'ASC' }}
    sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
  >
    <AutocompleteInput
      source='applicant_id'
      filterToQuery={filterToQuery('name')}
      sx={{
        width: '300px',
      }}
    />
  </ReferenceInput>,

  <ReferenceInput
    key='methodsEngineer_id'
    source='methodsEngineer_id'
    reference='profiles'
    // sort={{ field: 'name', order: 'ASC' }}
    sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
  >
    <AutocompleteInput
      source='methodsEngineer_id'
      filterToQuery={filterToQuery('name')}
      sx={{
        width: '300px',
      }}
    />
  </ReferenceInput>,
]

function FixtureList() {
  const { permissions, isLoading: permissionsLoading } = usePermissions()
  const translate = useTranslate()

  const Priority = [
    { id: 'High', name: translate('myroot.priority.high') },
    { id: 'Medium', name: translate('myroot.priority.medium') },
    { id: 'Low', name: translate('myroot.priority.low') },
  ]

  if (permissionsLoading) {
    return <Loading />
  }

  // function calculateDaysToComplete(record) {
  //   if (!record.applicationDate) {
  //     return 'n/a' // Return "n/a" if applicationDate is null or undefined
  //   }
  //   const applicationDate = new Date(record.applicationDate)
  //   const deliveryDate = record.deliveryDate
  //     ? new Date(record.deliveryDate)
  //     : new Date() // Use today's date if delivery date is null or undefined
  //   const daysToComplete =
  //     Math.abs(deliveryDate - applicationDate) / (1000 * 60 * 60 * 24) // difference in days
  //   if (!record.deliveryDate) {
  //     return `> ${Math.round(daysToComplete)}` // Indicate that the number of days is a minimum if delivery date is null or undefined
  //   }

  //   return Math.round(daysToComplete) // Round the result
  // }

  // function daysToEstimatedDeliveryDate(record) {
  //   if (!record.applicationDate || !record.estimatedDeliveryDate) {
  //     return 'n/a' // Return "n/a" if either date is null or undefined
  //   }
  //   const applicationDate = new Date(record.applicationDate)
  //   const estimatedDeliveryDate = new Date(record.estimatedDeliveryDate)
  //   const daysToEstimatedDeliveryDate =
  //     Math.abs(estimatedDeliveryDate - applicationDate) / (1000 * 60 * 60 * 24) // difference in days
  //   return Math.round(daysToEstimatedDeliveryDate)
  // }

  // function daysToExpectedDeliveryDate(record) {
  //   if (!record.applicationDate || !record.expectedDate) {
  //     return 'n/a' // Return "n/a" if either date is null or undefined
  //   }
  //   const applicationDate = new Date(record.applicationDate)
  //   const expectedDate = new Date(record.expectedDate)
  //   const daysToExpectedDeliveryDate =
  //     Math.abs(expectedDate - applicationDate) / (1000 * 60 * 60 * 24) // difference in days
  //   return Math.round(daysToExpectedDeliveryDate)
  // }

  return (
    <List
      filters={fixtureFilter}
      perPage={25}
      // aside={<FixtureStatusFilterSidebar />}
      sort={{ field: 'applicationDate', order: 'DESC' }}
      exporter={FixtureExporter}
      filterDefaultValues={{ fxrCompleted: false }}
    >
      <Datagrid
        rowClick='edit'
        bulkActionButtons={permissions && permissions.isAdmin ? true : false}
        sort={{ field: 'estimatedDeliveryDate', order: 'DESC' }}
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          '& .RaDatagrid-headerCell': {
            backgroundColor: 'PaleTurquoise',
          },
        }}
      >
        <WithRecord
          render={(record) => {
            return (
              <ReferenceField
                link={false}
                source='fixtureStatus_id'
                reference='fixture-statuses'
              >
                <WithRecord
                  render={(statusRecord) => {
                    return (
                      <ProgressWithLabel
                        value={statusRecord.code}
                        fxrCompleted={record.fxrCompleted}
                      />
                    )
                  }}
                />
              </ReferenceField>
            )
          }}
        />
        <DateField locales='zh-CN' source='expectedDate' label='Expected' />
        {/* <DateField
          locales='zh-CN'
          source='estimatedDeliveryDate'
          label='MTD Estimated'
        /> */}

        <FunctionField
          label='Priority'
          render={(record) => {
            const priority = Priority.find((p) => p.id === record.priority)
            return (
              <span>
                {priority ? priority.name : ''}
                {record.isCriticalForProduction && (
                  <PriorityHighIcon sx={{ color: 'red', marginLeft: 1 }} />
                )}
              </span>
            )
          }}
        />
        <FunctionField
          label='Purchase ETA'
          render={(record) => {
            const today = new Date()
            const purchaseETA = new Date(record.purchaseETA)
            const isExpired = purchaseETA < today
            const formattedDate = !isNaN(purchaseETA)
              ? new Intl.DateTimeFormat('zh-CN', {
                  year: 'numeric',
                  month: 'numeric',
                  day: 'numeric',
                }).format(purchaseETA)
              : ''
            return (
              <span style={{ color: isExpired ? 'red' : 'inherit' }}>
                {formattedDate}
              </span>
            )
          }}
        />
        <TextField
          source='fxrNumber'
          options={{ useGrouping: false }}
          label='FXR No.'
        />

        {/* to show multiple date for KPI */}
        {/* <WrapperField label='Expected • Estimated • Completed'>
          <FunctionField
            render={(record) => {
              const daysToExpected = daysToExpectedDeliveryDate(record)
              const daysToEstimated = daysToEstimatedDeliveryDate(record)
              const daysToComplete = calculateDaysToComplete(record)

              const daysToEstimatedDisplay =
                daysToEstimated > daysToExpected ? (
                  <span style={{ color: 'orange' }}>{daysToEstimated}</span>
                ) : (
                  daysToEstimated
                )

              const daysToCompleteDisplay =
                daysToComplete > daysToEstimated ? (
                  <span style={{ color: 'red' }}>{daysToComplete}</span>
                ) : (
                  daysToComplete
                )

              return (
                <span style={{ whiteSpace: 'nowrap' }}>
                  {daysToExpected} • {daysToEstimatedDisplay} •{' '}
                  {daysToCompleteDisplay} days
                </span>
              )
            }}
          />
        </WrapperField> */}

        {/* Commented to save screen space */}
        {/* <WithRecord
          render={(record) => (
            <BooleanField
              source='feasibility'
              sx={{
                color: record.feasibility === false ? 'red' : 'green',
              }}
            />
          )}
        /> */}

        <DateField locales='zh-CN' source='applicationDate' />
        <TextField source='productType' />
        <TextField label='ST ECRN' source='stECRNnumber' />
        <TextField source='fixtureName' />
        {/* Commented to save screen space */}

        <ReferenceField
          source='applicant_id'
          reference='profiles'
          link={(record) =>
            `?displayedFilters=%7B%22applicant_id%22%3Atrue%7D&filter=%7B%22applicant_id%22%3A%22${record.id}%22%7D&order=DESC&page=1&perPage=10&sort=applicationDate`
          }
        >
          <ChipField source='name' />
        </ReferenceField>

        <ReferenceField
          source='methodsEngineer_id'
          reference='profiles'
          link={(record) =>
            `?displayedFilters=%7B%22methodsEngineer_id%22%3Atrue%7D&filter=%7B%22methodsEngineer_id%22%3A%22${record.id}%22%7D&order=DESC&page=1&perPage=10&sort=applicationDate`
          }
        >
          <ChipField source='name' />
        </ReferenceField>

        <TextField label='QD Validation No.' source='fixtureValidationNumber' />
        {/* <DateField locales='zh-CN' source='deliveryDate' /> */}
        {/* Commented to save screen space */}
        {/* <NumberField source='u8Number' /> */}
        {/* {permissions && (permissions.isAdmin || permissions.isMethods) && (
          <TextField source='trackingNumber' />
        )} */}
        <ShowButton />
      </Datagrid>
    </List>
  )
}

export default FixtureList

QuickFilter.propTypes = {
  label: PropTypes.string,
}
