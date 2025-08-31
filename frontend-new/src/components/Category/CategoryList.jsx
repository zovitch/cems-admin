/**
 * @file CategoryList.jsx
 * @description This component renders a list of categories using react-admin's List and Datagrid components.
 *
 * The list displays category code (as a number) and description (as text).
 * It's configured to show 25 items per page and sort by code in ascending order.
 * Clicking on a row will navigate to the show view for that category.
 * Bulk actions are disabled for this list.
 */

import { List, Datagrid, TextField, NumberField } from 'react-admin'

function CategoryList() {
  return (
    <List perPage={25} sort={{ field: 'code', order: 'ASC' }}>
      <Datagrid rowClick='show' bulkActionButtons={false}>
        <NumberField source='code' />

        <TextField source={`description`} />
      </Datagrid>
    </List>
  )
}

export default CategoryList
