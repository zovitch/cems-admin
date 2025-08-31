/**
 * ProfileList Component
 *
 * A React Admin list component that displays user profiles in a datagrid format.
 * Features include:
 * - Filtering profiles by name
 * - Displaying user email through reference field
 * - Conditional rendering of admin-only fields (isEngineer, isMethods, isAdmin, isActive)
 * - Permission-based access control
 * - 25 items per page pagination
 *
 * @component
 */

import {
  List,
  Datagrid,
  TextField,
  ReferenceField,
  FunctionField,
  usePermissions,
  BooleanField,
  TextInput,
} from 'react-admin'

const ProfileList = () => {
  const { isLoading, permissions } = usePermissions()

  const profileFilter = [
    <TextInput
      key={1}
      source='name.like'
      alwaysOn
      label='resources.profiles.fields.name'
    />,
  ]

  return isLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <List
      filters={profileFilter}
      perPage={50}
      sort={{ field: 'isActive', order: 'DESC' }}
    >
      <Datagrid
        rowClick='show'
        bulkActionButtons={false}
        rowSx={(record) => ({
          opacity: record.isActive ? 1 : 0.5,
          backgroundColor: record.isActive ? 'inherit' : '#f5f5f5',
        })}
      >
        <TextField source='name' />
        <ReferenceField source='user_id' reference='users' link={false}>
          <FunctionField render={(record) => record && `${record.email}`} />
        </ReferenceField>

        {permissions && permissions.isAdmin && (
          <BooleanField source='isActive' />
        )}
        {permissions && permissions.isAdmin && (
          <BooleanField source='isEngineer' />
        )}
        {permissions && permissions.isAdmin && (
          <BooleanField source='isMethods' />
        )}
        {permissions && permissions.isAdmin && (
          <BooleanField source='isAdmin' />
        )}
      </Datagrid>
    </List>
  )
}

export default ProfileList
