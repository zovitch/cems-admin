/**
 * @component UserCreate
 * @description Component for creating new user entries in the system.
 * This component provides a form interface for user creation with role-based field access.
 *
 * Features:
 * - Creates new user with username, email, and role settings
 * - Admin-only fields for ID and admin status
 * - Engineer role toggle for all authorized users
 * - Redirects to show view after successful creation
 *
 * @requires react-admin
 * @permissions Requires admin permissions for full access to all fields
 */

import {
  BooleanInput,
  Create,
  SimpleForm,
  TextInput,
  usePermissions,
} from 'react-admin'

function UserCreate() {
  const { isLoading, permissions } = usePermissions()

  return isLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Create redirect='show'>
      <SimpleForm>
        {permissions && permissions.isAdmin && <TextInput source='id' />}
        <TextInput source='username' />
        <TextInput source='email' />
        <BooleanInput source='isEngineer' />
        {permissions && permissions.isAdmin && (
          <BooleanInput source='isAdmin' />
        )}
      </SimpleForm>
    </Create>
  )
}

export default UserCreate
