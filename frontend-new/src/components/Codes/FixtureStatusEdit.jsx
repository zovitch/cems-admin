/**
 * Fixture Status Edit Component
 *
 * This component provides a form interface for editing fixture status entries.
 * It's built using react-admin components for standardized admin UI.
 *
 * Uses:
 * - SimpleForm with validation
 * - Number and Text inputs for various status properties
 * - Custom PageTitle and EditToolbar components
 */
import { Edit, NumberInput, required, SimpleForm, TextInput } from 'react-admin'

import { PageTitle } from './PageTitle'
import { EditToolbar } from '../../layout/EditToolbar'

function FixtureStatusEdit() {
  return (
    <Edit title={<PageTitle />}>
      <SimpleForm toolbar={<EditToolbar />}>
        <NumberInput source='code' validate={required()} />
        <TextInput source='name' validate={required()} />
        <TextInput source='descriptionCompleted' validate={required()} />
        <TextInput source='descriptionActive' validate={required()} />
      </SimpleForm>
    </Edit>
  )
}

export default FixtureStatusEdit
