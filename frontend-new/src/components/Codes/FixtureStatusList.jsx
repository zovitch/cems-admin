/**
 * FixtureStatusList component for displaying fixture status entries in a data grid.
 *
 * @file FixtureStatusList.jsx - Renders a paginated list of fixture statuses
 * @module components/Codes/FixtureStatusList
 *
 * @description
 * This component displays fixture status information in a React-Admin List with pagination.
 * It shows code, name, and description fields in a tabular format.
 * The list is sorted by code in ascending order by default and displays 25 items per page.
 * Clicking a row will navigate to the 'show' view for that fixture status.
 *
 * @requires react-admin
 */
import { Datagrid, List, NumberField, TextField } from 'react-admin'

function FixtureStatusList() {
  return (
    <List perPage={25} sort={{ field: 'code', order: 'ASC' }}>
      <Datagrid rowClick='show' bulkActionButtons={false}>
        <NumberField source='code' />
        <TextField source='name' />
        <TextField source='descriptionCompleted' />
        <TextField source='descriptionActive' />
      </Datagrid>
    </List>
  )
}

export default FixtureStatusList
