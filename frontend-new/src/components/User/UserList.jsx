/**
 * @component UserList
 * @description Component for displaying a list of all users in the system.
 * Provides a filterable and sortable grid view of user entries with role-based access.
 *
 * Features:
 * - Displays user information in a data grid format
 * - Quick filters for user roles (Engineer filter)
 * - Row-level click actions based on user permissions
 * - Conditional navigation to edit or show views
 * - Email and boolean field formatting
 *
 * @requires react-admin
 * @permissions
 * - Regular users: View-only access
 * - Engineers/Admins: Can access edit view on row click
 * - No bulk actions available for any role
 */

import {
  Datagrid,
  EmailField,
  List,
  TextField,
  BooleanField,
  usePermissions,
  SearchInput,
  useTranslate,
} from 'react-admin'

import PropTypes from 'prop-types'

import { Chip } from '@mui/material'

function UserList() {
  const { isLoading, permissions } = usePermissions()

  const QuickFilter = ({ label }) => {
    const translate = useTranslate()
    return <Chip sx={{ marginBottom: 1 }} label={translate(label)} />
  }
  // add propTypes for QuickFilter
  QuickFilter.propTypes = {
    label: PropTypes.string,
  }

  const userFilters = [
    <SearchInput key={1} source='q' alwaysOn />,
    <QuickFilter
      key={2}
      source='isEngineer'
      label='Engineer'
      defaultValue={true}
    />,
  ]

  return isLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <List filters={userFilters}>
      <Datagrid
        rowClick={
          permissions && (permissions.isAdmin || permissions.isEngineer)
            ? 'edit'
            : 'show'
        }
        bulkActionButtons={false}
      >
        <TextField source='username' />
        <EmailField source='email' />
        {/* <BooleanField source='isAdmin' /> */}
        <BooleanField source='isEngineer' />
      </Datagrid>
    </List>
  )
}

export default UserList
