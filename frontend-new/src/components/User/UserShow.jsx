/**
 * @component UserShow
 * @description Component for displaying detailed information about a single user.
 * Shows user details in a read-only format with permission-based field visibility.
 *
 * Features:
 * - Displays comprehensive user information
 * - Role-based field visibility
 * - Formatted display of email and boolean values
 * - Protected admin-only fields
 *
 * @requires react-admin
 * @permissions
 * - All users: Can view basic user information
 * - Admin users: Additional access to ID and admin status fields
 * - No edit capabilities (handled by UserEdit component)
 */

import {
  BooleanField,
  EmailField,
  Show,
  SimpleShowLayout,
  TextField,
  usePermissions,
} from 'react-admin'

function UserShow() {
  const { isLoading, permissions } = usePermissions()

  return isLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Show>
      <SimpleShowLayout>
        {permissions && permissions.isAdmin ? <TextField source='id' /> : null}
        <TextField source='username' />
        <EmailField source='email' />
        <BooleanField source='isEngineer' />
        {permissions && permissions.isAdmin ? (
          <BooleanField source='isAdmin' />
        ) : null}
      </SimpleShowLayout>
    </Show>
  )
}

export default UserShow
