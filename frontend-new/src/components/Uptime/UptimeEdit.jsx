/**
 * UptimeEdit Component
 *
 * A React Admin edit component for modifying machine uptime records.
 * Features include:
 * - Machine reference display with localized designation
 * - Array input for multiple uptime entries
 * - Each uptime entry contains:
 *   - Timestamp (date)
 *   - Hours (cumulated)
 *   - Pieces (cumulated)
 * - Automatic date initialization
 * - Custom styling for machine information
 * - Redirect to list view after save
 *
 * @component
 */

import {
  ArrayInput,
  DateInput,
  Edit,
  NumberInput,
  ReferenceField,
  SimpleForm,
  SimpleFormIterator,
  TextField,
  useLocaleState,
  WrapperField,
} from 'react-admin'

function UptimeEdit() {
  const [locale] = useLocaleState()

  return (
    <Edit redirect='list'>
      <SimpleForm>
        <ReferenceField
          source='machine_id'
          reference='machines'
          label='Machine'
          link={false}
        >
          <WrapperField>
            <TextField
              source='machineNumber'
              sx={{
                fontSize: '1.2rem',
              }}
            />
            <TextField
              source={locale === 'cn' ? 'designationCN' : 'designation'}
              sx={{
                fontSize: '1.2rem',
              }}
            />
          </WrapperField>
        </ReferenceField>

        <ArrayInput
          source='uptime'
          label='resources.uptimes.customFields.uptime'
        >
          <SimpleFormIterator inline>
            <DateInput
              source='timestamp'
              defaultValue={new Date().toISOString().slice(0, 10)}
            />
            <NumberInput source='hours' />
            <NumberInput source='pieces' />
          </SimpleFormIterator>
        </ArrayInput>
      </SimpleForm>
    </Edit>
  )
}

export default UptimeEdit
