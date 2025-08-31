/**
 * @fileoverview Building creation form component.
 *
 * This component provides a form interface for creating new building repair request.
 * It conditionally displays different form fields based on user permissions,
 * and pre-fills certain fields with default values.
 *
 * The form includes fields for:
 * - Applicant selection (only visible to admins and engineers)
 * - Application date (defaults to current date)
 * - Problem explanation
 * - Requirements
 * - Reason
 * - Expected date
 *
 * @requires react-admin
 * @requires ../../layout/Caption
 * @requires ../../layout/filterToQuery
 */

import {
  Create,
  SimpleForm,
  ReferenceInput,
  DateTimeInput,
  AutocompleteInput,
  useGetIdentity,
  TextInput,
  usePermissions,
  required,
} from 'react-admin'

import { Caption } from '../../layout/Caption'
import { filterToQuery } from '../../layout/filterToQuery'

function BuildingCreate() {
  const { identity, isLoading: identityLoading } = useGetIdentity()
  const { permissions } = usePermissions()

  return identityLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Create redirect='show'>
      <SimpleForm
        sx={{
          border: '2px solid BurlyWood',
        }}
      >
        <ReferenceInput
          source='applicant_id'
          reference='profiles'
          // sort={{ field: 'name', order: 'ASC' }}
          sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
        >
          <AutocompleteInput
            defaultValue={identityLoading ? null : identity.profile_id} // by default it will show the logged in user
            filterToQuery={filterToQuery('name')}
            hidden={
              permissions && (permissions.isAdmin || permissions.isEngineer)
                ? false
                : true
            }
            validate={required()}
          ></AutocompleteInput>
        </ReferenceInput>
        <DateTimeInput source='applicationDate' defaultValue={new Date()} />
        <TextInput source='problemExplanation' sx={{ width: 500 }} multiline />
        <Caption />
        <TextInput source='requirement' sx={{ width: 500 }} multiline />
        <Caption />
        <TextInput source='reason' sx={{ width: 500 }} multiline />
        <Caption />
        <DateTimeInput source='expectedDate' />
      </SimpleForm>
    </Create>
  )
}

export default BuildingCreate
