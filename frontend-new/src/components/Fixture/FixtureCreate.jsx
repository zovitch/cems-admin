/**
 * @fileoverview Component for creating new fixture requests in the CEMS Admin application
 * @module components/Fixture/FixtureCreate
 * @description Provides a form interface for users to create fixture requests with multiple fields, validates inputs,
 *              automatically assigns initial status, and handles the creation process including status updates.
 *
 * @requires react
 * @requires react-admin
 * @requires @mui/material
 * @requires @mui/icons-material/Error
 * @requires ../../layout/Caption
 * @requires ../../layout/EditToolbar
 * @requires ../../layout/NullableDateInput
 * @requires ../../layout/filterToQuery
 *
 * @function FixtureCreate
 * @returns {JSX.Element} A React Admin Create component with a tabbed form for fixture creation
 *
 * @example
 * import FixtureCreate from './components/Fixture/FixtureCreate';
 *
 * // Inside your route configuration
 * <Resource name="fixtures" create={FixtureCreate} />
 *
 * @notes
 * - Automatically fetches investment number choices from JSON file
 * - Creates both a fixture record and an associated status update in a single workflow
 * - Sets initial status to the first available fixture status (not started)
 * - Pre-populates applicant with current user's profile ID
 * - Includes validation for required fields
 */
import { useEffect, useState } from 'react'
import {
  ArrayInput,
  AutocompleteInput,
  BooleanInput,
  Create,
  FormTab,
  Loading,
  NumberInput,
  RadioButtonGroupInput,
  ReferenceInput,
  SimpleFormIterator,
  TabbedForm,
  TextInput,
  useCreate,
  useGetIdentity,
  useGetList,
  useNotify,
  useRedirect,
  useTranslate,
  required,
} from 'react-admin'

import { filterToQuery } from '../../layout/filterToQuery'

import { Grid, Typography } from '@mui/material'
import ErrorIcon from '@mui/icons-material/Error'

import { Caption } from '../../layout/Caption'
import { EditToolbar } from '../../layout/EditToolbar'
import { NullableDateInput } from '../../layout/NullableDateInput'

function FixtureCreate() {
  const [investmentNumberchoices, setInvestmentNumberchoices] = useState([])
  const [createFixture] = useCreate()
  const [createFixtureStatusUpdate] = useCreate()
  const notify = useNotify()
  const redirect = useRedirect()

  useEffect(() => {
    fetch('/investmentNumberchoices.json')
      .then((response) => response.json())
      .then((data) => setInvestmentNumberchoices(data))
  }, [])

  const translate = useTranslate()
  const { identity, isLoading: identityLoading } = useGetIdentity()

  // Get the id for the first item in the list,
  const {
    data: statusNotStartedData,
    isLoading: fixtureStatusesLoading,
    error: fixtureStatusError,
  } = useGetList('fixture-statuses', {
    pagination: { page: 1, perPage: 1 },
    sort: { field: 'code', order: 'ASC' },
  }) // to get the first one of the list

  // To assign a status update as we create the request.
  const handleSubmit = (formData) => {
    //we fist need to create the fixture request and then create the status update
    createFixture(
      'fixtures',
      {
        data: {
          ...formData,
        },
      },
      {
        onSuccess: (response) => {
          // Create a status update for the new fixture
          createFixtureStatusUpdate('fixture-status-updates', {
            data: {
              fxr_id: response.id, // fxr_id is the id of the new fixture been created
              fxrStatus_id: statusNotStartedData[0].id,
              fxrNewStatus_id: statusNotStartedData[0].id,
              timestamp: formData.applicationDate,
            },
          })
          //notify including the fxrNumber
          notify('resources.fixtures.notifications.fixtureCreated', {
            type: 'info',
          })
          redirect('/fixtures')
        },
        onFailure: (error) => {
          console.log('fixture creation error', error)
          notify('resources.fixtures.notifications.fixtureCreationError', {
            type: 'error',
          })
        },
      },
    )
  }

  if (identityLoading || fixtureStatusesLoading) return <Loading />
  if (fixtureStatusError) return <div>Error</div>

  const statusNotStarted_id = statusNotStartedData && statusNotStartedData[0].id

  return identityLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Create redirect='list'>
      <TabbedForm
        toolbar={<EditToolbar />}
        variant='outlined'
        sx={{
          border: '2px solid PaleTurquoise',
        }}
        onSubmit={handleSubmit}
      >
        <FormTab label='resources.fixtures.tabs.fixtureRequestDetails'>
          <Grid container spacing={3}>
            <Grid item xs={6} container direction='column'>
              <BooleanInput
                source='feasibility'
                defaultValue={true}
                sx={{ display: 'none' }}
              />
              <ReferenceInput
                source='fixtureStatus_id'
                reference='fixture-statuses'
                sort={{ field: 'code', order: 'ASC' }}
              >
                <AutocompleteInput
                  defaultValue={statusNotStarted_id}
                  sx={{ display: 'none' }}
                ></AutocompleteInput>
              </ReferenceInput>
              <NullableDateInput
                source='applicationDate'
                defaultValue={new Date()}
              />
              <ReferenceInput
                source='applicant_id'
                reference='profiles'
                // sort={{ field: 'name', order: 'ASC' }}
                sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
              >
                <AutocompleteInput
                  defaultValue={identity.profile_id}
                  filterToQuery={filterToQuery('name')}
                ></AutocompleteInput>
              </ReferenceInput>
              <RadioButtonGroupInput
                source='applicantDepartment'
                choices={[
                  { id: 'PRD', name: 'PRD' },
                  { id: 'MTD', name: 'MTD' },
                  { id: 'QD', name: 'QD' },
                ]}
                defaultValue={'PRD'}
                label={false}
              />
              <BooleanInput
                source='isCriticalForProduction'
                label={translate('resources.fixtures.customFields.critical')}
                options={{
                  checkedIcon: <ErrorIcon />,
                }}
              />
              <ReferenceInput
                source='applicantApprovedBy_id'
                reference='profiles'
                // sort={{ field: 'name', order: 'ASC' }}
                sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
              >
                <AutocompleteInput filterToQuery={filterToQuery('name')} />
              </ReferenceInput>
              <TextInput multiline source='purpose' />
              <Caption />
              <TextInput source='stECRNnumber' defaultValue='XXX' />
              <Typography
                variant='caption'
                paragraph
                style={{
                  color: 'grey',
                  fontStyle: 'italic',
                  fontSize: '0.6em',
                  marginTop: '-25px',
                }}
              >
                {translate('myroot.form.STecrnNumber')}
              </Typography>
              <NumberInput source='quantityOfFixture' />
              <ArrayInput source='fixtureDrawingNumber'>
                <SimpleFormIterator inline>
                  <TextInput />
                </SimpleFormIterator>
              </ArrayInput>
              <Typography
                variant='caption'
                paragraph
                style={{
                  color: 'grey',
                  fontStyle: 'italic',
                  fontSize: '0.6em',
                  marginTop: '-25px',
                }}
              >
                {translate('myroot.form.noteDrawingNumbers')}
              </Typography>
              <TextInput source='fixtureName' />
              <TextInput source='productType' />
              <AutocompleteInput
                source='investmentNumber'
                choices={investmentNumberchoices}
              />
              <Typography
                variant='caption'
                paragraph
                style={{
                  color: 'grey',
                  fontStyle: 'italic',
                  fontSize: '0.6em',
                  marginTop: '-25px',
                }}
              >
                {translate('myroot.form.investmentNumberCaption')}
              </Typography>
              <NullableDateInput
                source='expectedDate'
                parse={(value) => (value ? `${value}T00:00:00` : '')}
                validate={required()}
              />
              <TextInput
                source='requirements'
                multiline
                validate={required()}
              />
              <Caption />
            </Grid>
          </Grid>
        </FormTab>
      </TabbedForm>
    </Create>
  )
}

export default FixtureCreate
