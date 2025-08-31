/**
 * CategoryEdit Component
 *
 * This component provides a form for editing category entities in the admin interface.
 * It uses React Admin's Edit component with a simple form containing code and description fields.
 *
 * Features:
 * - Permission-based display: Shows loading state while checking permissions
 * - Conditional field editing: 'code' field is only editable by administrators
 * - Required validation on the 'code' field
 * - Custom toolbar for form actions
 * - Custom page title
 *
 * @component
 */
import {
  Edit,
  SimpleForm,
  NumberInput,
  TextInput,
  usePermissions,
  required,
} from 'react-admin'

import { PageTitle } from './PageTitle'
import { EditToolbar } from '../../layout/EditToolbar'

function CategoryEdit() {
  const { permissions, isLoading: permissionsLoading } = usePermissions()
  return permissionsLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Edit title={<PageTitle />}>
      <SimpleForm toolbar={<EditToolbar />}>
        <NumberInput
          source='code'
          disabled={permissions && permissions.isAdmin ? false : true}
          validate={required()}
        />
        <TextInput source='description' />
      </SimpleForm>
    </Edit>
  )
}

export default CategoryEdit
