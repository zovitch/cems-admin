/**
 * UptimeList Component
 *
 * A React Admin list component for displaying machine uptime records.
 * Features include:
 * - Machine filtering by number and designation
 * - Localized content display (en/cn)
 * - Array field display for uptime entries
 * - Custom styling for uptime data chips
 * - Integration with UptimeExporter for data export
 * - Click-through to edit functionality
 * - Disabled bulk actions for better UX
 *
 * @component
 */

import {
  ArrayField,
  AutocompleteInput,
  ChipField,
  Datagrid,
  List,
  ReferenceField,
  ReferenceInput,
  SingleFieldList,
  TextField,
  useLocaleState,
  useTranslate,
  WrapperField,
} from 'react-admin'

import { filterToQuery } from '../../layout/filterToQuery'
import { UptimeExporter } from './UptimeExporter'

function UptimeList() {
  const [locale] = useLocaleState()
  const translate = useTranslate()

  const uptimeFilters = [
    <ReferenceInput
      key={1}
      source='machine_id'
      reference='machines'
      label={'resources.machines.fields.machineNumber'}
      alwaysOn
    >
      <AutocompleteInput
        label={translate('resources.machines.fields.machineNumber')}
        source='machine_id'
        filterToQuery={filterToQuery('machineNumber')}
        sx={{
          width: '150px',
        }}
        optionText={(choice) => `${choice.machineNumber}`}
      />
    </ReferenceInput>,

    <ReferenceInput
      key={2}
      source='machine_id'
      reference='machines'
      label={
        locale === 'cn'
          ? translate(`resources.machines.fields.designationCN`)
          : translate(`resources.machines.fields.designation`)
      }
      alwaysOn
    >
      <AutocompleteInput
        label={
          locale === 'cn'
            ? translate(`resources.machines.fields.designationCN`)
            : translate(`resources.machines.fields.designation`)
        }
        source='machine_id'
        filterToQuery={
          locale === 'cn'
            ? filterToQuery('designationCN')
            : filterToQuery('designation')
        }
        sx={{
          width: '400px',
        }}
        optionText={(record) =>
          locale === 'cn' ? record.designationCN : record.designation
        }
      />
    </ReferenceInput>,
  ]

  return (
    <List filters={uptimeFilters} exporter={UptimeExporter}>
      <Datagrid rowClick='edit' bulkActionButtons={false}>
        <ReferenceField source='machine_id' reference='machines' link={false}>
          <WrapperField>
            <TextField source='machineNumber' />{' '}
            <TextField
              source={locale === 'cn' ? 'designationCN' : 'designation'}
            />
          </WrapperField>
        </ReferenceField>

        <ArrayField
          source='uptime'
          label='resources.uptimes.customFields.uptime'
        >
          <SingleFieldList>
            <WrapperField>
              <ChipField
                source='timestamp'
                sx={{
                  borderColor: 'primary.main',
                  borderStyle: 'solid',
                  borderWidth: '2px',
                }}
              />
              <ChipField
                source='hours'
                sx={{
                  borderColor: 'secondary.main',
                  borderStyle: 'solid',
                  borderWidth: '2px',
                }}
              />
              <ChipField
                source='pieces'
                // sx={{
                //   borderColor: 'accent.main',
                //   borderStyle: 'solid',
                //   borderWidth: '2px',
                // }}
              />
            </WrapperField>
          </SingleFieldList>
        </ArrayField>
      </Datagrid>
    </List>
  )
}

export default UptimeList
