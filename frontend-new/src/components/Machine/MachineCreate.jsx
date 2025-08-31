/**
 * @file MachineCreate.jsx
 * @description Component for creating new machines in the system.
 *
 * This component provides a form interface for creating new machines with the following fields:
 * - machineNumber: Required text input for the machine identifier
 * - qualityNumber: Text input for quality control number
 * - designation: Wide text input for machine description
 * - designationCN: Wide text input for Chinese machine description
 * - category_id: Required reference input for machine category
 * - location_id: Required reference input for machine location
 * - acquiredDate: Date input for acquisition date
 * - manufacturingDate: Date input for manufacturing date
 * - manufacturer_id: Reference input with autocomplete for manufacturer
 * - investmentNumber: Text input for investment tracking
 * - costCenter: Text input for cost center assignment
 * - currency: Text input for price currency
 * - purchasedPrice: Number input for machine cost
 * - comment: Wide text input for additional notes
 * - afaNumber: Text input for AFA tracking number
 * - rfaNumber: Text input for RFA tracking number
 *
 * The component uses React-Admin's Create and SimpleForm components with a custom styled border.
 * After successful creation, it redirects to the machine show view.
 */

import {
  Create,
  SimpleForm,
  SelectInput,
  TextInput,
  ReferenceInput,
  DateTimeInput,
  AutocompleteInput,
  required,
  useLocaleState,
} from 'react-admin'

import { filterToQuery } from '../../layout/filterToQuery'
function MachineCreate() {
  const [locale] = useLocaleState()

  return (
    <Create redirect='show'>
      <SimpleForm
        sx={{
          border: '2px solid darkseagreen',
        }}
      >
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
          sort={{ field: 'name', order: 'ASC' }}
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

        <TextInput source='investmentNumber' />

        <TextInput source='costCenter' />

        <TextInput source='currency' />
        <TextInput type='number' source='purchasedPrice' />

        <TextInput source='comment' style={{ width: '500px' }} />

        <TextInput source='afaNumber' />
        <TextInput source='rfaNumber' />
      </SimpleForm>
    </Create>
  )
}

export default MachineCreate
