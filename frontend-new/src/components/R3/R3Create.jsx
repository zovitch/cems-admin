/**
 * R3Create Component
 *
 * A React Admin create component for creating new R3 repair records.
 * Features include:
 * - Automatic R3 number generation based on year and sequence
 * - Machine selection with localized designation
 * - Failure code selection with radio buttons
 * - Permission-based field access control
 * - Auto-population of applicant from user identity
 * - Required field validation
 * - Search notes and instructions display
 * - Custom styling with visual indicators
 * - Automatic date initialization
 * - Support for both simple and detailed failure explanations
 *
 * @component
 */

import {
  Create,
  SimpleForm,
  ReferenceInput,
  DateTimeInput,
  AutocompleteInput,
  useGetIdentity,
  RadioButtonGroupInput,
  TextInput,
  BooleanInput,
  useTranslate,
  usePermissions,
  required,
  useLocaleState,
} from 'react-admin'

import { Typography } from '@mui/material/'

import { useQuery } from 'react-query'
import { filterToQuery } from '../../layout/filterToQuery'

function R3Create() {
  const [locale] = useLocaleState()
  const translate = useTranslate()

  const { identity, isLoading: identityLoading } = useGetIdentity()
  const { permissions } = usePermissions()

  const { data } = useQuery('r3s', async () => {
    const year = new Date().getFullYear().toString().slice(-2)
    const lowerLimit = Number(String(year) + '0000')
    const upperLimit = Number(String(year) + '9999')

    const res = await fetch(
      `${
        import.meta.env.VITE_APP_API_URL
      }/r3s?filter[where][r3Number][between][0]=${lowerLimit}&filter[where][r3Number][between][1]=${upperLimit}`,
    )
    const r3s = await res.json()

    const r3Numbers = r3s.map((e) => e.r3Number)

    let maxR3 = lowerLimit

    for (let i = 0; i < r3Numbers.length; i++) {
      let value = r3Numbers[i]
      maxR3 = value > maxR3 ? value : maxR3
    }

    return Number(maxR3)
  })

  // create the R3 Number before saving into database
  const transform = (r3Data) => ({
    ...r3Data,
    r3Number: Number(data) + 1,
  })

  const SearchNote = () => (
    <>
      <Typography variant='h6'>
        {translate('myroot.sideNotes.notes')}
      </Typography>
      <Typography variant='body2'>
        {translate('myroot.sideNotes.noteSearchMachineNo2')}
      </Typography>
    </>
  )

  return identityLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Create redirect='show' transform={transform}>
      <SimpleForm
        sx={{
          border: '2px solid HotPink',
        }}
      >
        <SearchNote />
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

        <BooleanInput source='machineStopped' />

        <ReferenceInput
          source='failureCode_id'
          reference='failurecodes'
          sort={{ field: 'code', order: 'ASC' }}
        >
          <RadioButtonGroupInput
            style={{ width: '500px' }}
            optionText={(choice) => `${choice.code}  ${choice.name} `}
            row={false}
            validate={required()}
          />
        </ReferenceInput>

        <TextInput
          source={`failureExplanation`}
          multiline
          style={{ width: '500px' }}
        />
        <TextInput source='remark' style={{ width: '500px' }} />
        <DateTimeInput source='r3Date' defaultValue={new Date()} />
        <ReferenceInput
          source='applicant_id'
          reference='profiles'
          // sort={{ field: 'name', order: 'ASC' }}
          sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
        >
          <AutocompleteInput
            defaultValue={identityLoading ? null : identity.profile_id}
            filterToQuery={filterToQuery('name')}
            hidden={
              permissions && (permissions.isAdmin || permissions.isEngineer)
                ? false
                : true
            }
            sx={{ width: '500px' }}
          ></AutocompleteInput>
        </ReferenceInput>
      </SimpleForm>
    </Create>
  )
}

export default R3Create
