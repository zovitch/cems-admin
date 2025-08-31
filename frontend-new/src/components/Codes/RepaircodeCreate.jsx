/**
 * @fileoverview Component for creating new repair codes in the admin interface
 * @module components/Codes/RepaircodeCreate
 *
 * @requires react-admin
 */

import {
  Create,
  NumberInput,
  required,
  SimpleForm,
  TextInput,
} from 'react-admin'

function RepaircodeCreate() {
  return (
    <Create redirect='list'>
      <SimpleForm>
        <NumberInput source='code' validate={required()} />
        <TextInput source='name' style={{ width: '300px' }} />
      </SimpleForm>
    </Create>
  )
}

export default RepaircodeCreate
