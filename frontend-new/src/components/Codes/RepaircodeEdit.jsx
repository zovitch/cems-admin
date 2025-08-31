/**
 * @module RepaircodeEdit
 * @file Component for editing repair codes in the admin interface
 * @requires react-admin
 * @requires ../Codes/PageTitle
 * @requires ../../layout/EditToolbar
 *
 * @description
 * Provides a form interface for editing existing repair code records.
 * The form includes fields for the numeric code (required) and name.
 * Uses custom PageTitle and EditToolbar components for consistent UI.
 *
 * @exports {Function} RepaircodeEdit - React component for repair code editing
 */
import { Edit, NumberInput, required, SimpleForm, TextInput } from 'react-admin'

import { PageTitle } from './PageTitle'
import { EditToolbar } from '../../layout/EditToolbar'

function RepaircodeEdit() {
  return (
    <Edit title={<PageTitle />}>
      <SimpleForm toolbar={<EditToolbar />}>
        <NumberInput source='code' validate={required()} />
        <TextInput source='name' />
      </SimpleForm>
    </Edit>
  )
}
export default RepaircodeEdit
