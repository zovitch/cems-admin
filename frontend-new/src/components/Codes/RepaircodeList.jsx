/**
 * Component for displaying a list of repair codes using react-admin.
 *
 * @component
 * @returns {JSX.Element} A React-Admin List component displaying repair codes in a Datagrid
 * with 'code' and 'name' columns, sorted by code in ascending order.
 * @example
 * return (
 *   <RepaircodeList />
 * )
 */
import { Datagrid, List, NumberField, TextField } from 'react-admin'

function RepaircodeList() {
  return (
    <List perPage={25} sort={{ field: 'code', order: 'ASC' }}>
      <Datagrid rowClick='show' bulkActionButtons={false}>
        <NumberField source='code' />

        <TextField source='name' />
      </Datagrid>
    </List>
  )
}

export default RepaircodeList
