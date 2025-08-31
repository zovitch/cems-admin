/**
 * ProfileCreate Component
 *
 * A React Admin create component for creating new user profiles.
 * Features include:
 * - Auto-population of name field from user's identity
 * - User email association through reference input
 * - Permission-based field access (admin vs regular user)
 * - Required field validation
 * - Automatic redirect to list view after creation
 * - Custom styling for email input field
 *
 * @component
 */

import {
  Create,
  SimpleForm,
  ReferenceInput,
  TextInput,
  useGetIdentity,
  required,
  AutocompleteInput,
  usePermissions,
} from 'react-admin'

import { filterToQuery } from '../../layout/filterToQuery'

function ProfileCreate() {
  const { isLoading, permissions } = usePermissions()
  const { identity, isLoading: identityLoading } = useGetIdentity()

  return isLoading || identityLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Create redirect='list'>
      <SimpleForm>
        <TextInput
          source='name'
          defaultValue={identityLoading ? null : identity.fullName}
          validate={required()}
        />

        <ReferenceInput source='user_id' reference='users'>
          <AutocompleteInput
            source='user_id'
            disabled={permissions && permissions.isAdmin ? false : true}
            validate={required()}
            sx={{
              width: '200px',
            }}
            filterToQuery={filterToQuery('email')}
            optionText={(record) => `${record.email}`}
          />
        </ReferenceInput>
      </SimpleForm>
    </Create>
  )
}

export default ProfileCreate
