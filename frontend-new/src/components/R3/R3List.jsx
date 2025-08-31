/**
 * R3List Component
 *
 * A React Admin list component for displaying and managing R3 repair records.
 * Features include:
 * - Quick filters for unfinished repairs and engineering work in progress
 * - Advanced filtering by R3 number (exact, greater than, less than)
 * - Machine filtering by number and designation
 * - Repair status and duration tracking
 * - Localized content display (en/cn)
 * - Permission-based access control
 * - Side panel with search notes and instructions
 * - Integration with R3Exporter for data export
 * - Custom styling for repair status indicators
 *
 * @component
 */

import {
  List,
  Datagrid,
  TextField,
  ReferenceField,
  ChipField,
  ReferenceInput,
  TextInput,
  WrapperField,
  AutocompleteInput,
  DateField,
  useTranslate,
  usePermissions,
  useLocaleState,
  useGetIdentity,
  // Edit,
  // SimpleForm,
  // DateTimeInput,
  // SelectInput,
  // useRecordContext,
  // useResourceContext,
  // WithRecord,
  // required,
} from 'react-admin'

import PropTypes from 'prop-types'

import { R3Exporter } from './R3Exporter'

import { Chip } from '@mui/material'
import { Box, Typography } from '@mui/material/'

// import { Caption } from '../../layout/Caption'
// import { EditToolbar } from '../../layout/EditToolbar'
import { RepairMachineLegend } from '../../layout/RepairMachineLegend'
import { RepairStatus } from '../../layout/RepairStatus'

import { filterToQuery } from '../../layout/filterToQuery'
import { RepairDuration } from '../../layout/RepairDuration'

// const R3Panel = () => {
//   const record = useRecordContext()
//   const resource = useResourceContext()
//   const { permissions, isLoading: permissionsLoading } = usePermissions()
//   const { identity, isLoading: identityLoading } = useGetIdentity()

//   return identityLoading || permissionsLoading ? (
//     <div>Waiting for identification...</div>
//   ) : (
//     <Edit
//       resource={resource}
//       actions={null}
//       id={record.id}
//       /* disable the app title change when shown */
//       title=' '
//     >
//       <SimpleForm
//         toolbar={<EditToolbar />}
//         sx={{
//           border: '2px solid HotPink',
//         }}
//       >
//         <ReferenceInput
//           source='failureCode_id'
//           reference='failurecodes'
//           sort={{ field: 'code', order: 'ASC' }}
//         >
//           <SelectInput style={{ width: '500px' }} validate={required()} />
//         </ReferenceInput>

//         <TextInput
//           source={`failureExplanation`}
//           multiline
//           style={{ width: '500px' }}
//         />
//         <Caption />

//         <ReferenceInput
//           source='repairEngineer_id'
//           reference='profiles'
//           filter={{ isEngineer: true }}
//           sort={{ field: 'name', order: 'ASC' }}
//         >
//           <AutocompleteInput
//             disabled={permissions && !permissions.isEngineer}
//             filterToQuery={filterToQuery('name')}
//             style={{ width: '500px' }}
//           />
//         </ReferenceInput>
//         <TextInput
//           source='estimatedRepairTime'
//           disabled={permissions && !permissions.isEngineer}
//           style={{ width: '500px' }}
//         />

//         <TextInput source='remark' />
//         <DateTimeInput
//           disabled={permissions && !permissions.isEngineer}
//           source='engineeringRepairDate'
//           locales='zh-CN'
//         />
//         <WithRecord
//           render={(record) => (
//             <DateTimeInput
//               source='applicantValidationDate'
//               locales='zh-CN'
//               disabled={
//                 (permissions && permissions.isAdmin) ||
//                 record.applicant_id === identity.profile_id
//                   ? false
//                   : true
//               }
//             />
//           )}
//         />
//       </SimpleForm>
//     </Edit>
//   )
// }

function R3List() {
  const translate = useTranslate()
  const [locale] = useLocaleState()
  const { isLoading: identityLoading } = useGetIdentity()
  const { permissions, isLoading: permissionsLoading } = usePermissions()

  const QuickFilter = ({ label }) => {
    const translate = useTranslate()

    return <Chip sx={{ marginBottom: 1 }} label={translate(label)} />
  }
  // add propTypes for QuickFilter
  QuickFilter.propTypes = {
    label: PropTypes.string,
  }

  const Aside = () => (
    <div style={{ width: '15%', margin: '1em' }}>
      <Box sx={{ paddingBottom: '0.8em', paddingTop: '0.8em' }}>
        <Typography variant='h6'>
          {translate('myroot.sideNotes.notes')}
        </Typography>
      </Box>

      <Box sx={{ paddingBottom: '0.8em' }}>
        <Typography variant='body2'>
          {translate('myroot.sideNotes.noteSearchMachineNo2')}
        </Typography>
      </Box>
    </div>
  )

  const r3Filter = [
    <QuickFilter
      key={1}
      source='r3Completed'
      label='resources.r3s.customFields.unfinishedR3s'
      defaultValue={false}
    />,

    <QuickFilter
      key={2}
      source='engCompleted'
      label='resources.r3s.customFields.engWIP'
      defaultValue={false}
    />,

    <TextInput
      key={3}
      source='r3Number.eq'
      label='resources.r3s.fields.r3Number'
      sx={{
        width: '150px',
      }}
      alwaysOn
      resettable
    />,
    <TextInput
      key={4}
      source='r3Number.gte'
      label='resources.r3s.fields.r3Numbergte'
      sx={{
        width: '150px',
      }}
      resettable
    />,
    <TextInput
      key={5}
      source='r3Number.lte'
      label='resources.r3s.fields.r3Numberlte'
      sx={{
        width: '150px',
      }}
      resettable
    />,

    <ReferenceInput
      key={6}
      source='machine_id'
      reference='machines'
      label={'resources.machines.fields.machineNumber'}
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
      key={7}
      source='machine_id'
      reference='machines'
      label={
        locale === 'cn'
          ? translate(`resources.machines.fields.designationCN`)
          : translate(`resources.machines.fields.designation`)
      }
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

    <ReferenceInput
      key={8}
      source='applicant_id'
      reference='profiles'
      // sort={{ field: 'name', order: 'ASC' }}
      sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
    >
      <AutocompleteInput
        source='applicant_id'
        filterToQuery={filterToQuery('name')}
        sx={{
          width: '300px',
        }}
      />
    </ReferenceInput>,

    <ReferenceInput
      key={9}
      source='repairEngineer_id'
      reference='profiles'
      filter={{ isEngineer: true }}
      // sort={{ field: 'name', order: 'ASC' }}
      sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
    >
      <AutocompleteInput
        source='repairEngineer_id'
        filterToQuery={filterToQuery('name')}
        sx={{
          width: '300px',
        }}
      />
    </ReferenceInput>,
  ]

  return identityLoading || permissionsLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <List
      filters={r3Filter}
      sort={{ field: 'r3Date', order: 'DESC' }}
      filterDefaultValues={
        permissions && permissions.isEngineer
          ? { engCompleted: false }
          : { r3Completed: false }
      }
      aside={<Aside />}
      exporter={R3Exporter}
    >
      <>
        <Datagrid
          rowClick='edit'
          // expand={<R3Panel />}
          // rowStyle={postRowStyle}
          // isRowExpandable={(record) => !record.engineeringRepairDate || !record.applicantValidationDate  }
          sx={{
            backgroundColor: (theme) => theme.palette.background.paper,
            '& .RaDatagrid-headerCell': {
              backgroundColor: 'lavenderblush',
            },
          }}
          bulkActionButtons={false}
        >
          {/* <BooleanField source='engCompleted' /> */}
          <RepairStatus
            label={translate('resources.r3s.customFields.statusR3s')}
          />

          <RepairDuration
            label={translate('resources.r3s.customFields.repairDuration')}
          />

          <TextField source='r3Number' />
          <DateField source='r3Date' locales='zh-CN' />
          <ReferenceField
            source='machine_id'
            reference='machines'
            link={(record) =>
              `?filter=%7B%22machine_id%22%3A%22${record.id}%22%7D`
            } //FIXED: it seems that the record point to the reference record, not the current record, so we point to id and not <source>_id
          >
            <WrapperField>
              <TextField source='machineNumber' /> {' - '}
              <TextField
                source={locale === 'cn' ? 'designationCN' : 'designation'}
              />
            </WrapperField>
          </ReferenceField>
          <ReferenceField
            source='applicant_id'
            reference='profiles'
            link={(record) =>
              `?displayedFilters=%7B%22applicant_id%22%3Atrue%7D&filter=%7B%22applicant_id%22%3A%22${record.id}%22%7D&order=DESC&page=1&perPage=10&sort=r3Date`
            } //FIXED: it seems that the record point to the reference record, not the current record, so we point to id and not <source>_id
          >
            <ChipField source='name' />
          </ReferenceField>
          <ReferenceField
            source='repairEngineer_id'
            reference='profiles'
            link={(record) =>
              `?displayedFilters=%7B%22repairEngineer_id%22%3Atrue%7D&filter=%7B%22repairEngineer_id%22%3A%22${record.id}%22%7D&order=DESC&page=1&perPage=10&sort=r3Date`
            } //FIXED: it seems that the record point to the reference record, not the current record, so we point to id and not <source>_id
          >
            <ChipField source='name' />
          </ReferenceField>
          <ReferenceField
            source='machine_id'
            reference='machines'
            label='resources.machines.fields.location_id'
            link={false}
          >
            <ReferenceField
              source='location_id'
              reference='locations'
              link={false}
            >
              <TextField source='name' />
            </ReferenceField>
          </ReferenceField>
        </Datagrid>
        <RepairMachineLegend />
      </>
    </List>
  )
}

export default R3List
