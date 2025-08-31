/**
 * @file LocationList.jsx
 * @description Component for displaying a list of locations in the system.
 *
 * This component renders a paginated list of locations with the following features:
 * - Displays 25 items per page
 * - Sorts locations by name in ascending order
 * - Shows location name and owner information
 * - Implements row-level permissions based on user role
 * - Disables bulk actions
 * - Enables row click navigation to detail view
 *
 * The component uses React-Admin's List and Datagrid components for data display
 * and integrates with the permission system to control field visibility.
 */

import {
  List,
  Datagrid,
  TextField,
  ReferenceField,
  usePermissions,
} from 'react-admin'

function LocationList() {
  const { permissions } = usePermissions()

  return (
    <List perPage={25} sort={{ field: `name`, order: 'ASC' }}>
      <Datagrid rowClick='show' bulkActionButtons={false}>
        {permissions && !permissions.isAdmin && <TextField source={`name`} />}

        {permissions && permissions.isAdmin && <TextField source={`name`} />}
        <ReferenceField source='owner_id' reference='profiles' />
      </Datagrid>
    </List>
  )
}

export default LocationList
