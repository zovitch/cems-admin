/**
 * AnalysiscodeCreate Component
 *
 * A component that renders a form for creating new analysis code entries.
 * Uses React Admin's Create and SimpleForm components to handle form rendering and submission.
 *
 * Fields:
 * - code: Required numeric input field
 * - name: Optional text input field
 *
 * After successful creation, redirects to the list view.
 */
import {
  Create,
  NumberInput,
  required,
  SimpleForm,
  TextInput,
} from 'react-admin'

function AnalysiscodeCreate() {
  return (
    <Create redirect='list'>
      <SimpleForm>
        <NumberInput source='code' validate={required()} />
        <TextInput source='name' />
      </SimpleForm>
    </Create>
  )
}

export default AnalysiscodeCreate
