/**
 * Component that renders a list of failure codes in a data grid using react-admin
 *
 * This component displays failure codes with their numeric code and name in a sortable grid.
 * The list is configured to show 25 items per page and is sorted by code in ascending order.
 * Users can click on a row to view details of the failure code.
 *
 * @component
 * @returns {JSX.Element} A react-admin List component with Datagrid showing failure codes
 */
import { Datagrid, List, NumberField, TextField } from 'react-admin'

function FailurecodeList() {
  return (
    <List perPage={25} sort={{ field: 'code', order: 'ASC' }}>
      <Datagrid rowClick='show' bulkActionButtons={false}>
        <NumberField source='code' />

        <TextField source='name' />
      </Datagrid>
    </List>
  )
}

export default FailurecodeList
