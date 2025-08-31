/**
 * @file MachineList.jsx
 * @description Component for displaying and filtering a list of machines in the system.
 *
 * This component provides a comprehensive list view with the following features:
 * - Advanced filtering capabilities:
 *   - Machine number search
 *   - Quality number search
 *   - Designation search (language-specific)
 *   - Category filter
 *   - Location filter
 *   - Machine status quick filters (online/DFA)
 * - Custom styling with darkseagreen headers
 * - Role-based access control for edit buttons and DFA numbers
 * - Visual indicators for retired machines (strikethrough text)
 * - Language-aware field display (CN/EN)
 * - Side notes for search guidance
 *
 * The list is sorted by category and includes clickable references to
 * related categories and locations. It supports bulk action disabling
 * and row-click navigation to detail views.
 */

import {
  List,
  Datagrid,
  ReferenceField,
  TextField,
  ReferenceInput,
  WrapperField,
  useLocaleState,
  SelectInput,
  useTranslate,
  TextInput,
  WithRecord,
  EditButton,
  usePermissions,
  DateField,
  // ReferenceManyField,
  // SingleFieldList,
  // ChipField,
} from 'react-admin'

import { Chip, Typography } from '@mui/material/'
import PropTypes from 'prop-types'

const QuickFilter = ({ label }) => {
  const translate = useTranslate()
  return <Chip sx={{ marginBottom: 1 }} label={translate(label)} />
}

const MachineList = () => {
  const [locale] = useLocaleState()
  const translate = useTranslate()
  const { permissions } = usePermissions()

  const machineFilters = [
    <TextInput
      key={1}
      source='machineNumber.like'
      label='resources.machines.fields.machineNumber'
      alwaysOn
      sx={{
        width: '150px',
      }}
      resettable
    />,

    <TextInput
      key={8}
      source='qualityNumber.like'
      label='resources.machines.fields.qualityNumber'
      alwaysOn
      sx={{
        width: '150px',
      }}
      resettable
    />,

    <TextInput
      key={2}
      source='designation.like'
      label={`resources.machines.fields.designation`}
      alwaysOn={locale === 'cn' ? false : true}
      sx={{
        width: '300px',
      }}
      resettable
    />,

    <TextInput
      key={3}
      source='designationCN.like'
      label={`resources.machines.fields.designationCN`}
      alwaysOn={locale === 'cn' ? true : false}
      sx={{
        width: '300px',
      }}
      resettable
    />,

    <ReferenceInput
      key={4}
      source='category_id'
      reference='categories'
      sort={{ field: 'code', order: 'ASC' }}
    >
      <SelectInput />
    </ReferenceInput>,

    <ReferenceInput
      key={5}
      source='location_id'
      reference='locations'
      sort={{
        field: 'name',
        order: 'ASC',
      }}
    >
      <SelectInput />
    </ReferenceInput>,

    <QuickFilter
      key={6}
      label='resources.machines.fields.machineOnline'
      source='machineOnline'
      defaultValue={true}
    />,

    <QuickFilter
      key={7}
      label='resources.machines.customFields.equipmentDFA'
      source='retiredDate.lt'
      defaultValue={new Date().toISOString().slice(0, 10)}
    />,
  ]

  const AsideFilterNote = () => (
    <div style={{ width: 150, margin: '2em' }}>
      <Typography variant='h6'>
        {translate('myroot.sideNotes.notes')}
      </Typography>
      <Typography variant='body2'>
        {translate('myroot.sideNotes.noteSearchMachineNo')}
      </Typography>
    </div>
  )

  return (
    <List
      sort={{ field: 'category_id', order: 'ASC' }}
      filters={machineFilters}
      // filterDefaultValues={{ machineOnline: true }}
      aside={<AsideFilterNote />}
    >
      <Datagrid
        bulkActionButtons={false}
        rowClick='show'
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          '& .RaDatagrid-headerCell': {
            backgroundColor: 'darkseagreen',
          },
        }}
      >
        {permissions && permissions.isAdmin && <EditButton />}

        <WithRecord
          label='resources.machines.fields.machineNumber'
          render={(record) => (
            <TextField
              source='machineNumber'
              sx={{
                textDecoration: record.machineOnline ? 'none' : 'line-through',
                color: record.machineOnline ? 'inherit' : 'grey',
              }}
            />
          )}
        />

        <WithRecord
          label={
            locale === 'cn'
              ? 'resources.machines.fields.designationCN'
              : 'resources.machines.fields.designation'
          }
          render={(record) => (
            <TextField
              source={locale === 'cn' ? 'designationCN' : 'designation'}
              sx={{
                textDecoration: record.machineOnline ? 'none' : 'line-through',
                color: record.machineOnline ? 'inherit' : 'grey',
              }}
            />
          )}
        />

        {/* <ReferenceManyField
          reference='r3s'
          target='machine_id'
          sort={{ field: 'r3Date', order: 'DESC' }}
          filter={{ r3Completed: false }}
          allowEmpty={true}
          label={translate('resources.r3s.customFields.unfinishedR3s')}
        >
          <SingleFieldList>
            <ChipField source='r3Number' color='error' />
          </SingleFieldList>
        </ReferenceManyField> */}

        <ReferenceField
          source='category_id'
          reference='categories'
          link={(record) =>
            `?filter=%7B%22category_id%22%3A%22${record.id}%22%7D`
          } //FIXED: it seems that the record point to the reference record, not the current record, so we point to id and not <source>_id
        >
          <WrapperField>
            <TextField source='code' /> - <TextField source='description' />
          </WrapperField>
        </ReferenceField>
        <ReferenceField
          source='location_id'
          reference='locations'
          link={(record) =>
            `?filter=%7B%22location_id%22%3A%22${record.id}%22%7D`
          } //FIXED: it seems that the record point to the reference record, not the current record, so we point to id and not <source>_id
        >
          <TextField source={`name`} />
        </ReferenceField>
        {permissions && permissions.isAdmin && <TextField source='dfaNumber' />}
        <DateField locales='zh-CN' source='retiredDate' />
      </Datagrid>
    </List>
  )
}

export default MachineList

// add propTypes for QuickFilter
QuickFilter.propTypes = {
  label: PropTypes.string,
}
