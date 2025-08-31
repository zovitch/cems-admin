/**
 * @file ManufacturerList.jsx
 * @description Component for displaying and filtering a list of manufacturers in the system.
 *
 * This component provides a list view with the following features:
 * - Language-aware filtering:
 *   - Name search in English (default for non-CN locale)
 *   - Name search in Chinese (default for CN locale)
 * - Sorting by name in ascending order
 * - Disabled bulk actions
 * - Row-click navigation to detail view
 *
 * The component integrates with the locale system to provide appropriate
 * search fields based on the user's language preference.
 */

import {
  useLocaleState,
  Datagrid,
  List,
  TextInput,
  TextField,
} from 'react-admin'

function ManufacturerList() {
  const [locale] = useLocaleState()

  const manufacturerFilter = [
    <TextInput
      key={1}
      source='name.like'
      alwaysOn={locale === 'cn' ? false : true}
      resettable
      label='resources.manufacturers.fields.name'
    />,
    <TextInput
      key={2}
      source='nameCN.like'
      alwaysOn={locale === 'cn' ? true : false}
      resettable
      label='resources.manufacturers.fields.nameCN'
    />,
  ]

  return (
    <List sort={{ field: 'name', order: 'ASC' }} filters={manufacturerFilter}>
      <Datagrid rowClick='show' bulkActionButtons={false}>
        <TextField source={`name`} />
        <TextField source={`nameCN`} />
      </Datagrid>
    </List>
  )
}

export default ManufacturerList

// this filter only works for the exact match
// %7B"name"%3A{"like":"Rando", "options": "i"}%7D
// label={translate('resources.manufacturers.fields.name')}
