/**
 * @file AnalysiscodeList.jsx
 * @description List component for displaying analysis codes in a data grid.
 * Uses react-admin components to create a sortable, paginated view of analysis codes.
 *
 * The component displays a list of analysis codes with their numeric code and name
 * in a table format. Users can click on a row to view detailed information.
 * Bulk actions are disabled for this list.
 *
 * @component
 */

import { Datagrid, List, NumberField, TextField } from 'react-admin'

function AnalysiscodeList() {
  return (
    <List perPage={25} sort={{ field: 'code', order: 'ASC' }}>
      <Datagrid rowClick='show' bulkActionButtons={false}>
        <NumberField source='code' />

        <TextField source='name' />
      </Datagrid>
    </List>
  )
}

export default AnalysiscodeList
