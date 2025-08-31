/**
 * @file LocationEdit.jsx
 * @description Component for editing existing locations in the system.
 *
 * This component provides a form interface for modifying location details with the following fields:
 * - name: Text input for the location name
 * - owner_id: Reference input with autocomplete for selecting the location owner from profiles
 *
 * Features:
 * - Custom page title display
 * - Custom edit toolbar with save/cancel actions
 * - Autocomplete search for owner selection
 *
 * The component uses React-Admin's Edit and SimpleForm components to handle the update process.
 */

import {
  Edit,
  SimpleForm,
  TextInput,
  ReferenceInput,
  AutocompleteInput,
} from 'react-admin'

import { PageTitle } from './PageTitle'
import { EditToolbar } from '../../layout/EditToolbar'
import { filterToQuery } from '../../layout/filterToQuery'

function LocationEdit() {
  return (
    <Edit title={<PageTitle />}>
      <SimpleForm toolbar={<EditToolbar />}>
        <TextInput source={`name`} />
        <ReferenceInput
          source='owner_id'
          reference='profiles'
          // sort={{ field: 'name', order: 'ASC' }}
          sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
        >
          <AutocompleteInput
            filterToQuery={filterToQuery('name')}
            sx={{
              width: '200px',
            }}
          />
        </ReferenceInput>
      </SimpleForm>
    </Edit>
  )
}
export default LocationEdit
