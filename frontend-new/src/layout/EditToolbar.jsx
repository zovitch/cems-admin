/**
 * EditToolbar Component
 *
 * This component provides a customized toolbar for edit forms in the application.
 * It displays a save button for all users and conditionally shows a delete button
 * with confirmation dialog only for admin users.
 *
 * The toolbar uses flexbox layout to position buttons on opposite sides:
 * - Save button on the left
 * - Delete button on the right (admin only)
 *
 * @component
 * @example
 * // Inside an Edit component
 * <Edit toolbar={<EditToolbar />}>
 *   <SimpleForm>
 *     // form fields
 *   </SimpleForm>
 * </Edit>
 */
import {
  DeleteWithConfirmButton,
  SaveButton,
  Toolbar,
  usePermissions,
} from 'react-admin'

export function EditToolbar() {
  const { permissions } = usePermissions()

  return (
    <Toolbar
      style={{
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <SaveButton />
      {permissions && permissions.isAdmin ? <DeleteWithConfirmButton /> : null}
    </Toolbar>
  )
}
