/**
 * Component for editing failure codes in the admin interface.
 *
 * @component
 * @description Provides a form interface for editing existing failure code entries.
 * The form includes inputs for the numeric code and name of the failure code.
 *
 * @example
 * // In a route configuration
 * <Route path="/failurecodes/:id" element={<FailurecodeEdit />} />
 *
 * @returns {JSX.Element} A React Admin Edit form with fields for failure code data
 */
import { Edit, NumberInput, required, SimpleForm, TextInput } from 'react-admin'

import { PageTitle } from './PageTitle'
import { EditToolbar } from '../../layout/EditToolbar'

function FailurecodeEdit() {
  return (
    <Edit title={<PageTitle />}>
      <SimpleForm toolbar={<EditToolbar />}>
        <NumberInput source='code' validate={required()} />
        <TextInput source='name' />
      </SimpleForm>
    </Edit>
  )
}
export default FailurecodeEdit
