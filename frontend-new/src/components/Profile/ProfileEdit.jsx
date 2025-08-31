/**
 * ProfileEdit Component
 *
 * A React Admin edit component for modifying user profiles.
 * Features include:
 * - Permission-based field access control
 * - User can edit their own profile (name and initials)
 * - Admin users can edit all fields including:
 *   - Name and initials
 *   - Associated user email
 *   - Role flags (isEngineer, isMethods, isAdmin, isActive)
 * - Custom edit toolbar integration
 * - Required field validation
 *
 * @component
 */

import {
  Edit,
  SimpleForm,
  ReferenceInput,
  TextInput,
  usePermissions,
  useGetIdentity,
  useGetRecordId,
  BooleanInput,
  required,
  AutocompleteInput,
} from 'react-admin'

import { PageTitle } from './PageTitle'
import { EditToolbar } from '../../layout/EditToolbar'
import { filterToQuery } from '../../layout/filterToQuery'

function ProfileEdit() {
  const { isLoading, permissions } = usePermissions()
  const { identity, isLoading: identityLoading } = useGetIdentity()

  const recordId = useGetRecordId()

  return isLoading || identityLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Edit title={<PageTitle />}>
      <SimpleForm toolbar={<EditToolbar />}>
        <TextInput
          source='name'
          disabled={
            (permissions && permissions.isAdmin) ||
            (identity && identity.profile_id === recordId)
              ? false
              : true
          }
          validate={required()}
        />
        <TextInput
          source='initials'
          disabled={
            (permissions && permissions.isAdmin) ||
            (identity && identity.profile_id === recordId)
              ? false
              : true
          }
        />

        <ReferenceInput
          source='user_id'
          reference='users'
          sort={{ field: 'email', order: 'ASC' }}
        >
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

        <BooleanInput
          source='isActive'
          disabled={permissions && permissions.isAdmin ? false : true}
        />
        <BooleanInput
          source='isEngineer'
          disabled={permissions && permissions.isAdmin ? false : true}
        />
        <BooleanInput
          source='isMethods'
          disabled={permissions && permissions.isAdmin ? false : true}
        />
        {permissions && permissions.isAdmin && (
          <BooleanInput source='isAdmin' />
        )}
      </SimpleForm>
    </Edit>
  )
}

export default ProfileEdit
