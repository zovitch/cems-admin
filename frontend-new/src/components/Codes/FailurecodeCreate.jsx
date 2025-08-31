/**
 * A component that creates a new failure code entry using react-admin's Create form.
 *
 * This component renders a form with:
 * - A required numeric input field for the failure code
 * - A text input field for the name of the failure code
 *
 * After successful submission, the user is redirected to the list view.
 *
 * @component
 * @returns {JSX.Element} A Create form component for failure codes
 */
import {
  Create,
  NumberInput,
  required,
  SimpleForm,
  TextInput,
} from 'react-admin'

function FailurecodeCreate() {
  return (
    <Create redirect='list'>
      <SimpleForm>
        <NumberInput source='code' validate={required()} />
        <TextInput source='name' />
      </SimpleForm>
    </Create>
  )
}

export default FailurecodeCreate
