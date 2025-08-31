/**
 * @file MachineEdit.jsx
 * @description Component for editing existing machines in the system.
 *
 * This component provides a form interface for modifying machine details with comprehensive validation:
 * - Required fields: machineNumber, category_id, location_id
 * - Format validation for tracking numbers:
 *   - AFA numbers must match pattern AFA####
 *   - RFA numbers must match pattern RFA####
 *   - DFA numbers must match pattern DFA####
 * - Retired date validation when DFA number is present
 * - Role-based access control for retired date field
 *
 * Features:
 * - Custom page title display
 * - Related R3s display in aside panel
 * - Warning display for retired equipment
 * - Multilingual support for manufacturer names
 * - Custom edit toolbar with save/cancel actions
 *
 * The component includes data transformation to handle machine online status
 * and integrates with the permission system for field access control.
 */

import {
  Edit,
  SimpleForm,
  SelectInput,
  TextInput,
  ReferenceInput,
  DateTimeInput,
  WithRecord,
  AutocompleteInput,
  useTranslate,
  required,
  useLocaleState,
  usePermissions,
} from 'react-admin'

import { EditToolbar } from '../../layout/EditToolbar'

import { PageTitle } from './PageTitle'
import { Typography } from '@mui/material/'

import { filterToQuery } from '../../layout/filterToQuery'
import { RelatedR3s } from '../../layout/RelatedR3s'

const transform = (machineData) => ({
  ...machineData,
  machineOnline: !machineData.retiredDate,
  // machineOnline: !Boolean(machineData.retiredDate), //FIXED - Boolean() is redundant
})

const validateAfaNumber = (value) => {
  if (!value) return undefined
  const pattern = /^AFA\d{4}$/
  if (!value.match(pattern)) {
    return 'afaNumber must be in the format AFA#### with 4 digits'
  }
  return undefined
}

const validateRfaNumber = (value) => {
  if (!value) return undefined
  const pattern = /^RFA\d{4}$/
  if (!value.match(pattern)) {
    return 'rfaNumber must be in the format RFA#### with 4 digits'
  }
  return undefined
}

const validateDfaNumber = (value) => {
  if (!value) return undefined
  const pattern = /^DFA\d{4}$/
  if (!value.match(pattern)) {
    return 'dfaNumber must be in the format DFA#### with 4 digits'
  }
  return undefined
}

const validateRetiredDate = (value, allValues) => {
  if (allValues.dfaNumber && !value) {
    return 'retiredDate is required if dfaNumber is provided'
  }
  return undefined
}

const MachineEdit = () => {
  const [locale] = useLocaleState()
  const translate = useTranslate()
  const { isLoading, permissions } = usePermissions()

  return isLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Edit
      transform={transform}
      title={<PageTitle />}
      aside={<WithRecord render={() => <RelatedR3s />} />}
    >
      <SimpleForm
        sx={{
          border: '2px solid darkseagreen',
        }}
        toolbar={<EditToolbar />}
      >
        <WithRecord
          render={(record) =>
            record.retiredDate && (
              <Typography
                variant='h4'
                style={{
                  color: 'rgba(255, 0, 0, 0.54)',
                }}
              >
                {translate('resources.machines.customFields.equipmentDFA')}
              </Typography>
            )
          }
        />

        <TextInput source='machineNumber' validate={required()} />
        <TextInput source='qualityNumber' />

        <TextInput style={{ width: '500px' }} source='designation' />

        <TextInput style={{ width: '500px' }} source='designationCN' />

        <ReferenceInput
          source='category_id'
          reference='categories'
          sort={{ field: 'code', order: 'ASC' }}
        >
          <SelectInput style={{ width: '500px' }} validate={required()} />
        </ReferenceInput>

        <ReferenceInput
          source='location_id'
          reference='locations'
          sort={{ field: `name`, order: 'ASC' }}
        >
          <SelectInput style={{ width: '500px' }} validate={required()} />
        </ReferenceInput>
        <div
          style={{
            display: 'flex',
            gap: '1rem',
          }}
        >
          <DateTimeInput locales='zh-CN' source='acquiredDate' />
          <DateTimeInput locales='zh-CN' source='manufacturingDate' />
        </div>

        <ReferenceInput
          source='manufacturer_id'
          reference='manufacturers'
          sort={{ field: 'name', order: 'ASC' }}
        >
          <AutocompleteInput
            style={{ width: '500px' }}
            optionText={(record) =>
              locale === 'cn' ? record.nameCN : record.name
            }
            filterToQuery={
              locale === 'cn' ? filterToQuery('nameCN') : filterToQuery('name')
            }
          />
        </ReferenceInput>

        <TextInput source='model' style={{ width: '500px' }} />
        <TextInput source='serialNumber' style={{ width: '500px' }} />

        <TextInput source='investmentNumber' />

        <TextInput source='costCenter' />

        <TextInput source='currency' />
        <TextInput type='number' source='purchasedPrice' />

        <TextInput source='comment' style={{ width: '500px' }} />

        <TextInput source='afaNumber' validate={validateAfaNumber} />
        <TextInput source='rfaNumber' validate={validateRfaNumber} />
        <TextInput source='dfaNumber' validate={validateDfaNumber} />

        {permissions && (permissions.isMethods || permissions.isEngineer) && (
          <DateTimeInput
            locales='zh-CN'
            source='retiredDate'
            validate={validateRetiredDate}
          />
        )}
      </SimpleForm>
    </Edit>
  )
}

export default MachineEdit
