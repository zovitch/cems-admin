/**
 * @component UserEdit
 * @description Component for editing existing user information in the system.
 * Provides a form interface with role-based access control for updating user details.
 *
 * Features:
 * - Edit user profile including username, email, and role settings
 * - Conditional field access based on user permissions
 * - Protected admin status field (admin-only access)
 * - Engineer status toggle with permission-based restrictions
 *
 * @requires react-admin
 * @permissions
 * - Regular users: Can view but not edit
 * - Engineers: Can edit basic fields
 * - Admins: Full access to all fields including role management
 */

import {
  BooleanInput,
  Edit,
  SimpleForm,
  TextInput,
  usePermissions,
} from 'react-admin'

import { EditToolbar } from '../../layout/EditToolbar'

function UserEdit() {
  const { isLoading, permissions } = usePermissions()

  return isLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Edit>
      <SimpleForm toolbar={<EditToolbar />}>
        {permissions && permissions.isAdmin ? <TextInput source='id' /> : null}

        <TextInput
          source='username'
          disabled={permissions && permissions.isAdmin ? false : true}
        />
        <TextInput
          source='email'
          disabled={permissions && permissions.isAdmin ? false : true}
        />

        <BooleanInput
          source='isEngineer'
          disabled={
            permissions && (permissions.isAdmin || permissions.isEngineer)
              ? false
              : true
          }
        />
        {permissions && permissions.isAdmin && (
          <BooleanInput source='isAdmin' />
        )}
      </SimpleForm>
    </Edit>
  )
}

export default UserEdit
