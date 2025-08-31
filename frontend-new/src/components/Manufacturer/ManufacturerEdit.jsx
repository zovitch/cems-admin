/**
 * @file ManufacturerEdit.jsx
 * @description Component for editing existing manufacturers in the system.
 *
 * This component provides a form interface for modifying manufacturer details with the following fields:
 * - name: Required text input for the manufacturer name
 * - nameCN: Optional text input for the Chinese manufacturer name
 *
 * Features:
 * - Custom page title display
 * - Custom edit toolbar with save/cancel actions
 * - Required field validation for the name field
 *
 * The component uses React-Admin's Edit and SimpleForm components to handle the update process.
 */

import { Edit, required, SimpleForm, TextInput } from 'react-admin'

import { PageTitle } from './PageTitle'
import { EditToolbar } from '../../layout/EditToolbar'

function ManufacturerEdit() {
  return (
    <Edit title={<PageTitle />}>
      <SimpleForm toolbar={<EditToolbar />}>
        <TextInput source={`name`} validate={required()} />
        <TextInput source={`nameCN`} />
      </SimpleForm>
    </Edit>
  )
}

export default ManufacturerEdit
