/**
 * @file ManufacturerCreate.jsx
 * @description Component for creating new manufacturers in the system.
 *
 * This component provides a simple form interface for creating new manufacturers with the following fields:
 * - name: Required text input for the manufacturer name
 * - nameCN: Optional text input for the Chinese manufacturer name
 *
 * The component uses React-Admin's Create and SimpleForm components to handle the creation process.
 * After successful creation, it redirects to the default list view.
 */

import { Create, required, SimpleForm, TextInput } from 'react-admin'

function ManufacturerCreate() {
  return (
    <Create>
      <SimpleForm>
        <TextInput source={`name`} validate={required()} />
        <TextInput source={`nameCN`} />
      </SimpleForm>
    </Create>
  )
}

export default ManufacturerCreate
