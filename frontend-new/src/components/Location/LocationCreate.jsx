/**
 * @file LocationCreate.jsx
 * @description Component for creating new locations in the system.
 *
 * This component provides a form interface for creating new locations with the following fields:
 * - name: Text input for the location name
 * - owner_id: Reference input with autocomplete for selecting the location owner from profiles
 *
 * The component uses React-Admin's Create and SimpleForm components to handle the creation process.
 * After successful creation, it redirects to the location list view.
 */

import {
  Create,
  SimpleForm,
  TextInput,
  ReferenceInput,
  AutocompleteInput,
} from 'react-admin'

import { filterToQuery } from '../../layout/filterToQuery'

function LocationCreate() {
  return (
    <Create redirect='list'>
      <SimpleForm>
        <TextInput source={`name`} />
        <ReferenceInput
          source='owner_id'
          reference='profiles'
          // sort={{ field: 'name', order: 'ASC' }}
          sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
        >
          <AutocompleteInput
            filterToQuery={filterToQuery('name')}
            sx={{ width: '300px' }}
          />
        </ReferenceInput>
      </SimpleForm>
    </Create>
  )
}

export default LocationCreate
