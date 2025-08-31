/**
 * UptimeCreate Component
 *
 * A React Admin create component for creating new machine uptime records.
 * Features include:
 * - Machine selection with localized designation
 * - Filter for online machines only
 * - Array input for multiple uptime entries
 * - Each uptime entry contains:
 *   - Timestamp (date)
 *   - Hours (cumulated)
 *   - Pieces (cumulated)
 * - Automatic date initialization
 * - Required field validation
 * - Redirect to list view after creation
 *
 * @component
 */

import {
  AutocompleteInput,
  Create,
  ReferenceInput,
  SimpleForm,
  useLocaleState,
  required,
  useTranslate,
  NumberInput,
  DateInput,
  ArrayInput,
  SimpleFormIterator,
} from 'react-admin'

import { filterToQuery } from '../../layout/filterToQuery'

function UptimeCreate() {
  const [locale] = useLocaleState()
  const translate = useTranslate()

  return (
    <Create redirect='list'>
      <SimpleForm>
        <ReferenceInput
          source='machine_id'
          reference='machines'
          filter={{ machineOnline: true }}
        >
          <AutocompleteInput
            source='machine_id'
            style={{ width: '300px' }}
            filterToQuery={filterToQuery('machineNumber')}
            validate={required()}
            label={translate('resources.machines.fields.machineNumber')}
            optionText={(choice) => `${choice.machineNumber}`}
          />
        </ReferenceInput>

        <ReferenceInput
          source='machine_id'
          reference='machines'
          filter={{ machineOnline: true }}
        >
          <AutocompleteInput
            source='machine_id'
            style={{ width: '300px' }}
            filterToQuery={
              locale === 'cn'
                ? filterToQuery('designationCN')
                : filterToQuery('designation')
            }
            validate={required()}
            optionText={(record) =>
              locale === 'cn' ? record.designationCN : record.designation
            }
          />
        </ReferenceInput>

        <ArrayInput source='uptime'>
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
    </Create>
  )
}

export default UptimeCreate
