/**
 * FixtureStatusCreate Component
 *
 * This component provides a form to create new fixture statuses in the admin interface.
 * It uses react-admin components to render a form with validation.
 *
 * Fields:
 * - code: Numeric identifier for the fixture status
 * - name: Display name of the fixture status
 * - descriptionCompleted: Description text used when fixture is completed
 * - descriptionActive: Description text used when fixture is active
 *
 * After successful creation, the user is redirected to the list view.
 */
import {
  Create,
  NumberInput,
  required,
  SimpleForm,
  TextInput,
} from 'react-admin'

function FixtureStatusCreate() {
  return (
    <Create redirect='list'>
      <SimpleForm>
        <NumberInput source='code' validate={required()} />
        <TextInput source='name' validate={required()} />
        <TextInput source='descriptionCompleted' validate={required()} />
        <TextInput source='descriptionActive' validate={required()} />
      </SimpleForm>
    </Create>
  )
}

export default FixtureStatusCreate
