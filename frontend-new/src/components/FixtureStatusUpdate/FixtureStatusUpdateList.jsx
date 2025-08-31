/**
 * @fileoverview Component for displaying and managing fixture status updates in a list view.
 * This component uses React Admin's List and Datagrid components to display fixture status updates
 * with filtering capabilities and permission-based rendering of certain UI elements.
 *
 * @module components/FixtureStatusUpdate/FixtureStatusUpdateList
 * @requires react-admin
 * @requires ../../layout/filterToQuery
 * @requires ./FixtureStatusUpdateExporter
 *
 * @typedef {Object} Permissions
 * @property {boolean} isAdmin - Flag indicating if the current user has admin privileges
 *
 * @component
 * @example
 *  <FixtureStatusUpdateList />
 */
import {
  AutocompleteInput,
  Datagrid,
  DateField,
  List,
  Loading,
  ReferenceField,
  ReferenceInput,
  ShowButton,
  TextField,
  WrapperField,
  usePermissions,
} from 'react-admin'
import { filterToQuery } from '../../layout/filterToQuery'

import { FixtureStatusUpdateExporter } from './FixtureStatusUpdateExporter'

const fixtureUpdateFilter = [
  <ReferenceInput
    alwaysOn
    perPage={50}
    key={1}
    source='fxr_id'
    reference='fixtures'
  >
    <AutocompleteInput
      source='fxr_id'
      filterToQuery={filterToQuery('fxrNumber')}
      optionText={(record) => `${record.fxrNumber} • ${record.fixtureName}`}
      sx={{
        width: '300px',
      }}
    />
  </ReferenceInput>,
]

function FixtureStatusUpdateList() {
  const { permissions, isLoading: permissionsLoading } = usePermissions()

  if (permissionsLoading) {
    return <Loading />
  }

  return (
    <List
      filters={fixtureUpdateFilter}
      perPage={25}
      exporter={FixtureStatusUpdateExporter}
    >
      <Datagrid
        rowClick='edit'
        bulkActionButtons={permissions && permissions.isAdmin ? true : false}
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          '& .RaDatagrid-headerCell': {
            backgroundColor: 'PaleTurquoise',
          },
        }}
      >
        <ReferenceField source='fxr_id' reference='fixtures' label='FXR'>
          <WrapperField>
            FXR <TextField source='fxrNumber' /> •{' '}
            <TextField source='productType' /> •{' '}
            <TextField source='fixtureName' />
          </WrapperField>
        </ReferenceField>
        <ReferenceField
          source='fxrStatus_id'
          reference='fixture-statuses'
          label='Status'
        />
        <ReferenceField
          source='fxrNewStatus_id'
          reference='fixture-statuses'
          label='New Status'
        />
        {/* Timestamp  */}
        <DateField source='timestamp' showTime />

        {permissions && permissions.isAdmin ? <ShowButton /> : null}
      </Datagrid>
    </List>
  )
}

export default FixtureStatusUpdateList
