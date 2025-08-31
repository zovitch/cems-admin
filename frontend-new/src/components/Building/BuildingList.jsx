/**
 * BuildingList Component
 *
 * This file provides the interface for displaying and managing building repair requests.
 *
 * Components:
 * - BuildingPanel: An expandable panel that allows editing of building repair details.
 *   Access to certain fields is restricted based on user permissions (engineer/admin/applicant).
 *
 * - QuickFilter: A chip-based filter component used in the building list.
 *
 * - BuildingList: The main component that renders a list of building repair requests with filtering,
 *   sorting, and expandable details. Features include:
 *   - Filtering by completion status, problem explanation, applicant, and repair engineer
 *   - Row expansion for buildings without an engineering repair date
 *   - Custom status and duration indicators
 *   - Export functionality
 *
 * The list displays key information including repair status, duration, application date,
 * problem explanation, applicant, and repair engineer. Clicking on a row opens the edit form.
 *
 * Dependencies:
 * - react-admin components for data handling and UI
 * - Material UI for styling and visual components
 * - Custom components for specific functionality (BuildingExporter, RepairStatus, etc.)
 */
import {
  List,
  Edit,
  Datagrid,
  SimpleForm,
  TextField,
  ReferenceField,
  ChipField,
  ReferenceInput,
  TextInput,
  DateTimeInput,
  useRecordContext,
  AutocompleteInput,
  useResourceContext,
  DateField,
  WithRecord,
  useTranslate,
  usePermissions,
  useGetIdentity,
} from 'react-admin'

import PropTypes from 'prop-types'

import { BuildingExporter } from './BuildingExporter'

import { Chip } from '@mui/material'

import { EditToolbar } from '../../layout/EditToolbar'
import { Caption } from '../../layout/Caption'

import { RepairBuildingLegend } from '../../layout/RepairBuildingLegend'

import { filterToQuery } from '../../layout/filterToQuery'
import { RepairStatus } from '../../layout/RepairStatus'
import { RepairDuration } from '../../layout/RepairDuration'

const BuildingPanel = () => {
  const record = useRecordContext()
  const resource = useResourceContext()
  const { permissions, isLoading: permissionsLoading } = usePermissions()
  const { identity, isLoading: identityLoading } = useGetIdentity()

  return identityLoading || permissionsLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Edit
      resource={resource}
      actions={null}
      id={record.id}
      /* disable the app title change when shown */
      title=' '
    >
      <SimpleForm
        sx={{
          border: '2px solid BurlyWood',
        }}
        toolbar={<EditToolbar />}
      >
        <TextInput
          source='problemExplanation'
          multiline
          style={{ width: '500px' }}
        />
        <Caption />

        <ReferenceInput
          source='repairEngineer_id'
          reference='profiles'
          filter={{ isEngineer: true }}
          // sort={{ field: 'name', order: 'ASC' }}
          sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
        >
          <AutocompleteInput
            disabled={permissions && !permissions.isEngineer}
            filterToQuery={filterToQuery('name')}
            style={{ width: '500px' }}
          />
        </ReferenceInput>

        <TextInput
          source='estimatedRepairTime'
          disabled={permissions && !permissions.isEngineer}
          style={{ width: '500px' }}
        />

        <TextInput
          multiline
          style={{ width: '500px' }}
          source={`repairExplanation`}
          disabled={permissions && !permissions.isEngineer}
        />
        <Caption />

        <DateTimeInput
          disabled={permissions && !permissions.isEngineer}
          source='engineeringRepairDate'
          locales='zh-CN'
        />

        <WithRecord
          render={(record) => (
            <DateTimeInput
              source='applicantValidationDate'
              locales='zh-CN'
              disabled={
                (permissions && permissions.isAdmin) ||
                record.applicant_id === identity.profile_id
                  ? false
                  : true
              }
            />
          )}
        />
      </SimpleForm>
    </Edit>
  )
}

const QuickFilter = ({ label }) => {
  const translate = useTranslate()
  return <Chip sx={{ marginBottom: 1 }} label={translate(label)} />
}
// add propTypes for QuickFilter
QuickFilter.propTypes = {
  label: PropTypes.string,
}

function BuildingList() {
  const translate = useTranslate()

  const buildingFilter = [
    <QuickFilter
      key={1}
      source='interventionCompleted'
      label='resources.buildings.fields.requestNotCompleted'
      defaultValue={false}
    />,

    <TextInput
      key={2}
      source='problemExplanation.like'
      label={`resources.buildings.fields.problemExplanation`}
      alwaysOn
      resettable
    />,
    <ReferenceInput
      key={3}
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
      key={4}
      source='repairEngineer_id'
      reference='profiles'
      filter={{ isEngineer: true }}
      // sort={{ field: 'name', order: 'ASC' }}
      sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
    >
      <AutocompleteInput
        source='repairEngineer_id'
        filterToQuery={filterToQuery('name')}
        sx={{
          width: '300px',
        }}
      />
    </ReferenceInput>,
  ]

  return (
    <List
      filters={buildingFilter}
      sort={{ field: 'applicationDate', order: 'DESC' }}
      filterDefaultValues={{ interventionCompleted: false }}
      exporter={BuildingExporter}
    >
      <>
        <Datagrid
          rowClick='edit'
          expand={<BuildingPanel />}
          isRowExpandable={(record) => !record.engineeringRepairDate}
          sx={{
            backgroundColor: (theme) => theme.palette.background.paper,
            '& .RaDatagrid-headerCell': {
              backgroundColor: 'BlanchedAlmond',
            },
          }}
          bulkActionButtons={false}
        >
          <RepairStatus
            label={translate('resources.r3s.customFields.statusR3s')}
          />
          <RepairDuration
            label={translate('resources.r3s.customFields.repairDuration')}
          />

          <DateField source='applicationDate' locales='zh-CN' />
          <TextField
            source='problemExplanation'
            style={{
              display: 'inline-block',
              maxWidth: '40em',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          />
          <ReferenceField
            source='applicant_id'
            reference='profiles'
            link={(record) =>
              `?displayedFilters=%7B%22applicant_id%22%3Atrue%7D&filter=%7B%22applicant_id%22%3A%22${record.id}%22%7D&order=DESC&page=1&perPage=10&sort=applicationDate`
            } //FIXED: it seems that the record point to the reference record, not the current record, so we point to id and not <source>_id
          >
            <ChipField source='name' />
          </ReferenceField>
          <ReferenceField
            source='repairEngineer_id'
            reference='profiles'
            link={(record) =>
              `?displayedFilters=%7B%22repairEngineer_id%22%3Atrue%7D&filter=%7B%22repairEngineer_id%22%3A%22${record.id}%22%7D&order=DESC&page=1&perPage=10&sort=applicationDate`
            } //FIXED: it seems that the record point to the reference record, not the current record, so we point to id and not <source>_id
          >
            <ChipField source='name' />
          </ReferenceField>
        </Datagrid>
        <RepairBuildingLegend />
      </>
    </List>
  )
}

export default BuildingList
