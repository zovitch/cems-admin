/**
 * @component FixtureEdit
 * @description A React Admin Edit component for managing fixture requests. The component provides a tabbed form interface
 * for editing fixture details and tracks fixture status changes. It includes different levels of access based on user permissions
 * (admin, methods engineer, or regular user).
 *
 * The component is divided into five tabs:
 * 1. Fixture Request Details - Contains general information, status updates, comments, and primary fixture data
 * 2. Fixture Details - Contains part drawing numbers and additional technical details
 * 3. Validation 1 - Contains validation fields for the first validation step
 * 4. Validation 2 - Contains validation fields for the second validation step
 * 5. Validation 3 - Contains validation fields for the third validation step
 *
 * @returns {React.ReactElement} The fixture edit form with appropriate permissions and data handling
 *
 * @example
 * // Used in a route definition
 * <Resource name="fixtures" edit={<FixtureEdit />} />
 *
 * @dependencies
 * - Uses React Admin hooks (useUpdate, useCreate, useGetRecordId, etc.) for data management
 * - Uses custom components like LeftAlignedTimeline for status management
 * - Fetches investment number choices from an external JSON file
 * - Requires proper permissions setup to determine editable fields
 * - Uses FormDataConsumer to dynamically generate tracking numbers
 */

import { useEffect, useState } from 'react'
import {
  AutocompleteInput,
  Edit,
  NumberInput,
  ReferenceInput,
  TextInput,
  required,
  usePermissions,
  useLocaleState,
  useGetIdentity,
  ArrayInput,
  SimpleFormIterator,
  RadioButtonGroupInput,
  useTranslate,
  TabbedForm,
  FormTab,
  FormDataConsumer,
  Loading,
  useGetList,
  BooleanInput,
  useUpdate,
  useCreate,
  useGetRecordId,
  useNotify,
  TopToolbar,
  PrevNextButtons,
  ShowButton,
  SelectInput,
} from 'react-admin'

import { Grid, Typography, Box } from '@mui/material'
import ErrorIcon from '@mui/icons-material/Error'
import Divider from '@mui/material/Divider'

import { PageTitle } from './PageTitle'
import { filterToQuery } from '../../layout/filterToQuery'
import { EditToolbar } from '../../layout/EditToolbar'
import { Caption } from '../../layout/Caption'
import { NullableDateInput } from '../../layout/NullableDateInput'
import { TrackingNumber } from '../../layout/TrackingNumber'
import { CommentList } from '../../layout/CommentList'
import { NewCommentInput } from '../../layout/NewCommentInput'
import { LeftAlignedTimeline } from '../../layout/LeftAlignedTimeline'

const FixtureEdit = () => {
  const recordId = useGetRecordId()
  const [investmentNumberchoices, setInvestmentNumberchoices] = useState([])
  const [updateFixture] = useUpdate()
  const [createFixtureStatusUpdate] = useCreate()
  const notify = useNotify()
  // const redirect = useRedirect()  // for now if we update a fixture status we stay on the same page

  useEffect(() => {
    fetch('/investmentNumberchoices.json')
      .then((response) => response.json())
      .then((data) => setInvestmentNumberchoices(data))
  }, [])

  const translate = useTranslate()
  const locale = useLocaleState()
  const Priority = [
    { id: 'High', name: translate('myroot.priority.high') },
    { id: 'Medium', name: translate('myroot.priority.medium') },
    { id: 'Low', name: translate('myroot.priority.low') },
  ]
  const { isLoading: identityLoading } = useGetIdentity()
  const { permissions, isLoading: permissionsLoading } = usePermissions()
  const {
    data: methodsEngineerList,
    error: methodsEngineerError,
    isLoading: methodsEngineerLoading,
  } = useGetList('profiles', {
    filter: { isMethods: true },
    sort: { field: 'name', order: 'ASC' },
  })

  const {
    data: fxrStatusUpdate,
    error: fxrStatusUpdateError,
    isLoading: fxrStatusUpdateLoading,
  } = useGetList('fixture-status-updates', {
    filter: { fxr_id: recordId },
    sort: { field: 'timestamp', order: 'DESC' }, // this way we get the latest status update first
  })

  if (methodsEngineerError || fxrStatusUpdateError) {
    return <div>ERROR</div>
  }
  if (methodsEngineerLoading || fxrStatusUpdateLoading) <Loading />

  let fxrStatusIdCompleted

  if (
    fxrStatusUpdate &&
    Array.isArray(fxrStatusUpdate) &&
    fxrStatusUpdate.length > 0 &&
    fxrStatusUpdate[0].fxrNewStatus_id
  ) {
    fxrStatusIdCompleted = fxrStatusUpdate[0].fxrNewStatus_id
  }

  const handleStatusChange = (statusId) => {
    // First we need to update the fixture request, and then create the status update
    updateFixture(
      'fixtures',
      {
        id: recordId,
        data: {
          fixtureStatus_id: statusId,
          // set the boolean if the status is 100% to true for easy filtering
          fxrCompleted: statusId === fxrStatusIdCompleted,
        },
      },
      {
        onSuccess: () => {
          // Create a status update for the new fixture
          createFixtureStatusUpdate('fixture-status-updates', {
            data: {
              fxr_id: recordId,
              fxrStatus_id: fxrStatusIdCompleted,
              fxrNewStatus_id: statusId,
              timestamp: new Date(),
            },
          })
          // notify including the fxrNumber
          notify('resources.fixtures.notifications.fixtureUpdated', {
            type: 'info',
          })
          // redirect('/fixtures') // for now if we update a fixture status we stay on the same page
        },

        onFailure: (error) => {
          console.log('fixture update error', error)
          notify('resources.fixtures.notifications.fixtureUpdateError', {
            type: 'error',
          })
        },
      },
    )
  }
  // check there is an fxrStatus_id in the fxrStatusUpdate
  const hasFxrStatusId = fxrStatusUpdate?.some((u) => 'fxrStatus_id' in u)

  return identityLoading || permissionsLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Edit
      title={<PageTitle />}
      actions={
        <TopToolbar>
          <PrevNextButtons />
          <ShowButton />
        </TopToolbar>
      }
      transform={(data) => {
        return {
          ...data,
          fixtureDrawingNumber:
            data.fixtureDrawingNumber && data.fixtureDrawingNumber[0] === null
              ? ['']
              : data.fixtureDrawingNumber,
        }
      }}
    >
      <TabbedForm
        toolbar={<EditToolbar />}
        variant='outlined'
        sx={{
          border: '2px solid PaleTurquoise',
        }}
      >
        <FormTab label='resources.fixtures.tabs.fixtureRequestDetails'>
          <Grid container spacing={3}>
            <Grid item xs={4}>
              <Grid item xs={8}>
                {!fxrStatusUpdateLoading &&
                  fxrStatusUpdate &&
                  fxrStatusUpdate.length > 0 &&
                  hasFxrStatusId && (
                    <LeftAlignedTimeline
                      onStatusChange={handleStatusChange}
                      fxrStatusUpdate={fxrStatusUpdate}
                    />
                  )}
              </Grid>

              {permissions && (permissions.isAdmin || permissions.isMethods) ? (
                <BooleanInput
                  source='fxrCompleted'
                  disabled={
                    permissions &&
                    (permissions.isAdmin || permissions.isMethods)
                      ? false
                      : true
                  }
                />
              ) : null}

              <TextInput
                fullWidth
                source='fixtureValidationNumber'
                disabled={
                  permissions && (permissions.isAdmin || permissions.isMethods)
                    ? false
                    : true
                }
              />
              <Box
                sx={{
                  width: '100%',
                }}
              >
                <Divider
                  sx={{
                    mb: 2,
                  }}
                />
                <NewCommentInput source='comments' />
                {/* <Divider
                  sx={{
                    mb: 2,
                  }}
                /> */}
                <CommentList
                  source='comments'
                  sx={{
                    width: '100%',
                  }}
                />
              </Box>
            </Grid>

            <Grid item xs={8} container direction='column'>
              <Grid item container spacing={2}>
                <Grid item xs={4}>
                  <NumberInput
                    source='fxrNumber'
                    disabled={permissions && permissions.isAdmin ? false : true}
                    validate={required()}
                  />
                </Grid>
                <Grid item xs={4}>
                  <NullableDateInput
                    source='applicationDate'
                    disabled={permissions && permissions.isAdmin ? false : true}
                    validate={required()}
                  />
                </Grid>
                <Grid item xs={4}>
                  <NumberInput
                    source='u8Number'
                    disabled={
                      permissions &&
                      (permissions.isAdmin || permissions.isMethods)
                        ? false
                        : true
                    }
                  />
                </Grid>
              </Grid>
              <Grid item container spacing={2}>
                <Grid item xs={6}>
                  <ReferenceInput
                    source='applicant_id'
                    reference='profiles'
                    // sort={{ field: 'name', order: 'ASC' }}
                    sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
                  >
                    <AutocompleteInput
                      validate={required()}
                      filterToQuery={filterToQuery('name')}
                    ></AutocompleteInput>
                  </ReferenceInput>
                </Grid>
                <Grid item xs={6}>
                  <ReferenceInput
                    source='applicantApprovedBy_id'
                    reference='profiles'
                    // sort={{ field: 'name', order: 'ASC' }}
                    sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
                  >
                    <AutocompleteInput
                      filterToQuery={filterToQuery('name')}
                    ></AutocompleteInput>
                  </ReferenceInput>
                </Grid>
              </Grid>
              <Grid item container spacing={2}>
                <Grid item xs={6}>
                  <BooleanInput
                    source='isCriticalForProduction'
                    label={translate(
                      'resources.fixtures.customFields.critical',
                    )}
                    options={{
                      checkedIcon: <ErrorIcon />,
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <RadioButtonGroupInput
                    source='applicantDepartment'
                    choices={[
                      { id: 'PRD', name: 'PRD' },
                      { id: 'MTD', name: 'MTD' },
                      { id: 'QD', name: 'QD' },
                    ]}
                    label={false}
                    disabled={
                      permissions &&
                      (permissions.isAdmin || permissions.isMethods)
                        ? false
                        : true
                    }
                  />
                </Grid>
              </Grid>

              <TextInput multiline source='purpose' />
              <Caption />
              <TextInput source='stECRNnumber' />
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
              <Typography
                variant='caption'
                paragraph
                style={{
                  color: 'grey',
                  fontStyle: 'italic',
                  fontSize: '0.6em',
                  marginTop: '-25px',
                }}
              ></Typography>
              <NullableDateInput source='expectedDate' validate={required()} />
              <TextInput source='requirements' multiline />
              <Caption />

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
              <Grid item container spacing={2}>
                <Grid item xs={12}>
                  <ReferenceInput
                    source='supplier_id'
                    reference='manufacturers'
                    sort={{ field: 'name', order: 'ASC' }}
                  >
                    <AutocompleteInput
                      optionText={(record) =>
                        locale === 'cn' ? record.nameCN : record.name
                      }
                      filterToQuery={
                        locale === 'cn'
                          ? filterToQuery('nameCN')
                          : filterToQuery('name')
                      }
                      disabled={
                        permissions &&
                        (permissions.isAdmin || permissions.isMethods)
                          ? false
                          : true
                      }
                    />
                  </ReferenceInput>
                </Grid>
              </Grid>
              <Grid item container spacing={2}>
                <Grid item xs={6}>
                  <ReferenceInput
                    source='methodsEngineer_id'
                    reference='profiles'
                    // sort={{ field: 'name', order: 'ASC' }}
                    sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
                    filter={{ isMethods: true }}
                  >
                    <AutocompleteInput
                      disabled={
                        permissions &&
                        (permissions.isAdmin || permissions.isMethods)
                          ? false
                          : true
                      }
                      filterToQuery={filterToQuery('name')}
                    ></AutocompleteInput>
                  </ReferenceInput>
                </Grid>
                <Grid item xs={6}>
                  <ReferenceInput
                    source='methodsApproval_id'
                    reference='profiles'
                    // sort={{ field: 'name', order: 'ASC' }}
                    sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
                    filter={{ isMethods: true }}
                  >
                    <AutocompleteInput
                      disabled={
                        permissions &&
                        (permissions.isAdmin || permissions.isMethods)
                          ? false
                          : true
                      }
                      filterToQuery={filterToQuery('name')}
                    ></AutocompleteInput>
                  </ReferenceInput>
                </Grid>
              </Grid>
              <Grid item>
                <BooleanInput
                  source='feasibility'
                  disabled={
                    permissions &&
                    (permissions.isAdmin || permissions.isMethods)
                      ? false
                      : true
                  }
                />
              </Grid>
              <Grid item container spacing={2}>
                <Grid item xs={4}>
                  <NullableDateInput
                    source='purchaseETA'
                    disabled={
                      permissions &&
                      (permissions.isAdmin || permissions.isMethods)
                        ? false
                        : true
                    }
                  />
                </Grid>
                <Grid item xs={4}>
                  <NullableDateInput
                    source='estimatedDeliveryDate'
                    label='MTD Estimated Delivery Date'
                    disabled={
                      permissions &&
                      (permissions.isAdmin || permissions.isMethods)
                        ? false
                        : true
                    }
                  />
                </Grid>

                <Grid item xs={4}>
                  <NullableDateInput
                    source='deliveryDate'
                    disabled={
                      permissions &&
                      (permissions.isAdmin || permissions.isMethods)
                        ? false
                        : true
                    }
                  />
                </Grid>
                <Grid item>
                  <SelectInput
                    source='priority'
                    choices={Priority}
                    emptyText=''
                    emptyValue='-'
                  />

                  <FormDataConsumer>
                    {({ formData }) => {
                      const applicantDepartment = formData.applicantDepartment
                        ? formData.applicantDepartment
                        : translate(
                            'resources.fixtures.fields.departmentMissing',
                          )
                      const stECRNNumber = formData.stECRNnumber
                        ? formData.stECRNnumber
                        : 'XXX'
                      const investmentNumber = formData.investmentNumber
                        ? formData.investmentNumber
                        : translate(
                            'resources.fixtures.fields.investmentNumberMissing',
                          )
                      const initials =
                        formData.methodsEngineer_id && methodsEngineerList
                          ? (
                              methodsEngineerList.find(
                                (item) =>
                                  item.id === formData.methodsEngineer_id,
                              ) || {}
                            ).initials
                          : translate(
                              'resources.fixtures.fields.methodsEngineerMissing',
                            )

                      return permissions &&
                        (permissions.isAdmin || permissions.isMethods) ? (
                        <TrackingNumber
                          applicantDepartment={applicantDepartment}
                          investmentNumber={investmentNumber}
                          stECRNNumber={stECRNNumber}
                          initials={initials}
                        />
                      ) : null // if the user is not admin or methods, we don't show the tracking number
                    }}
                  </FormDataConsumer>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </FormTab>
        <FormTab label='resources.fixtures.tabs.fixtureDetails'>
          <ArrayInput
            source='partDrawingNumber'
            disabled={
              permissions && (permissions.isAdmin || permissions.isMethods)
                ? false
                : true
            }
          >
            <SimpleFormIterator inline fullWidth>
              <TextInput
                source='partDescription'
                sx={{
                  flexGrow: 2,
                }}
              />
              <TextInput source='partDrawingNumber' defaultValue='C-DWG-0' />
              <NumberInput
                source='quantity'
                defaultValue='1'
                sx={{
                  width: '70px',
                }}
              />
              <TextInput
                source='unit'
                defaultValue='pcs'
                sx={{
                  width: '70px',
                }}
              />
              <NullableDateInput source='leadtime' />
              <TextInput source='remark' />
            </SimpleFormIterator>
          </ArrayInput>
          <NumberInput
            source='u8Number'
            disabled={
              permissions && (permissions.isAdmin || permissions.isMethods)
                ? false
                : true
            }
          />
        </FormTab>
        <FormTab label='resources.fixtures.tabs.validation1'>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant='h6' gutterBottom>
                {translate('resources.fixtures.tabs.validation1')}
              </Typography>
              <Divider sx={{ mb: 2 }} />
            </Grid>

            <Grid item xs={3}>
              <NumberInput
                source='quantityOfFixtureValidation1'
                label={translate(
                  'resources.fixtures.fields.quantityOfFixtureValidation1',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>

            <Grid item xs={3}>
              <NumberInput
                source='quantityOfSampleTestedValidation1'
                label={translate(
                  'resources.fixtures.fields.quantityOfSampleTestedValidation1',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextInput
                source='fixtureMaterial'
                label={translate('resources.fixtures.fields.fixtureMaterial')}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextInput
                multiline
                source='keySizeCriticalParameters'
                label={translate(
                  'resources.fixtures.fields.keySizeCriticalParameters',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={3}>
              <BooleanInput
                source='safetyAndHandlingValidated1'
                label={translate(
                  'resources.fixtures.fields.safetyAndHandlingValidated1',
                )}
              />
            </Grid>
            <Grid item xs={9}>
              <TextInput
                multiline
                source='safetyAndHandlingComments1'
                label={translate(
                  'resources.fixtures.fields.safetyAndHandlingComments1',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>

            <Grid item xs={3}>
              <BooleanInput
                source='workerTrainingRequired'
                label={translate(
                  'resources.fixtures.fields.workerTrainingRequired',
                )}
              />
            </Grid>

            <Grid item xs={9}>
              <TextInput
                multiline
                source='workerTrainingDetails'
                label={translate(
                  'resources.fixtures.fields.workerTrainingDetails',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={3}>
              <BooleanInput
                source='workingInstructionRequired'
                label={translate(
                  'resources.fixtures.fields.workingInstructionRequired',
                )}
              />
            </Grid>

            <Grid item xs={9}>
              <TextInput
                multiline
                source='workingInstructionDetails'
                label={translate(
                  'resources.fixtures.fields.workingInstructionDetails',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={3}>
              <BooleanInput
                source='productOutputSatisfactory1'
                label={translate(
                  'resources.fixtures.fields.productOutputSatisfactory1',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={9}>
              <TextInput
                multiline
                source='productOutputComments1'
                label={translate(
                  'resources.fixtures.fields.productOutputComments1',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextInput
                multiline
                source='validation1Comments'
                label={translate(
                  'resources.fixtures.fields.validation1Comments',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={3}>
              <NullableDateInput
                source='validation1Date'
                label={translate('resources.fixtures.fields.validation1Date')}
              />
            </Grid>
            <Grid item xs={3}>
              <ReferenceInput
                source='validation1Engineer_id'
                reference='profiles'
                filter={{ isEngineer: true }}
                // sort={{ field: 'name', order: 'ASC' }}
                sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
                label={translate(
                  'resources.fixtures.fields.validation1Engineer_id',
                )}
              >
                <AutocompleteInput filterToQuery={filterToQuery('name')} />
              </ReferenceInput>
            </Grid>
          </Grid>
        </FormTab>

        <FormTab label='resources.fixtures.tabs.validation2'>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant='h6' gutterBottom>
                {translate('resources.fixtures.tabs.validation2')}
              </Typography>
              <Divider sx={{ mb: 2 }} />
            </Grid>
            <Grid item xs={3}>
              <NumberInput
                source='quantityOfFixtureValidation2'
                label={translate(
                  'resources.fixtures.fields.quantityOfFixtureValidation2',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={3}>
              <NumberInput
                source='quantityOfSampleTestedValidation2'
                label={translate(
                  'resources.fixtures.fields.quantityOfSampleTestedValidation2',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={6}></Grid>
            <Grid item xs={3}>
              <BooleanInput
                source='safetyAndHandlingValidated2'
                label={translate(
                  'resources.fixtures.fields.safetyAndHandlingValidated2',
                )}
              />
            </Grid>
            <Grid item xs={9}>
              <TextInput
                multiline
                source='safetyAndHandlingComments2'
                label={translate(
                  'resources.fixtures.fields.safetyAndHandlingComments2',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={3}>
              <BooleanInput
                source='productOutputSatisfactory2'
                label={translate(
                  'resources.fixtures.fields.productOutputSatisfactory2',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={9}>
              <TextInput
                multiline
                source='productOutputComments2'
                label={translate(
                  'resources.fixtures.fields.productOutputComments2',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>

            <Grid item xs={3}>
              <BooleanInput
                source='productionTrainingFullfilled'
                label={translate(
                  'resources.fixtures.fields.productionTrainingFullfilled',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>

            <Grid item xs={9}>
              <TextInput
                source='productionTrainingDetails'
                label={translate(
                  'resources.fixtures.fields.productionTrainingDetails',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={6}>
              <TextInput
                source='stockInformation'
                label={translate('resources.fixtures.fields.stockInformation')}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>

            <Grid item xs={6}>
              <TextInput
                source='stockInformationAndNextAction'
                label={translate(
                  'resources.fixtures.fields.stockInformationAndNextAction',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={3}>
              <NullableDateInput
                source='productionFeedback2Date'
                label={translate(
                  'resources.fixtures.fields.productionFeedback2Date',
                )}
              />
            </Grid>

            <Grid item xs={3}>
              <ReferenceInput
                source='validation2ProductionFeedback_id'
                label={translate(
                  'resources.fixtures.fields.validation2ProductionFeedback_id',
                )}
                reference='profiles'
                // sort={{ field: 'name', order: 'ASC' }}
                sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
              >
                <AutocompleteInput filterToQuery={filterToQuery('name')} />
              </ReferenceInput>
            </Grid>

            <Grid item xs={6}>
              <TextInput
                multiline
                source='productionFeedback2'
                label={translate(
                  'resources.fixtures.fields.productionFeedback2',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
          </Grid>
        </FormTab>
        <FormTab label='resources.fixtures.tabs.validation3'>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography variant='h6' gutterBottom>
                {translate('resources.fixtures.tabs.validation3')}
              </Typography>
              <Divider sx={{ mb: 2 }} />
            </Grid>
            <Grid item xs={3}>
              <NumberInput
                source='quantityOfFixtureValidation3'
                label={translate(
                  'resources.fixtures.fields.quantityOfFixtureValidation3',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>

            <Grid item xs={3}>
              <NumberInput
                source='quantityOfSampleTestedValidation3'
                label={translate(
                  'resources.fixtures.fields.quantityOfSampleTestedValidation3',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
            <Grid item xs={6}></Grid>

            <Grid item xs={3}>
              <NullableDateInput
                source='productionValidation3Date'
                label={translate(
                  'resources.fixtures.fields.productionValidation3Date',
                )}
              />
            </Grid>

            <Grid item xs={3}>
              <ReferenceInput
                source='validation3Production_id'
                label={translate(
                  'resources.fixtures.fields.validation3Production_id',
                )}
                reference='profiles'
                // sort={{ field: 'name', order: 'ASC' }}
                sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
              >
                <AutocompleteInput filterToQuery={filterToQuery('name')} />
              </ReferenceInput>
            </Grid>

            <Grid item xs={6}>
              <TextInput
                multiline
                source='productionValidation3'
                label={translate(
                  'resources.fixtures.fields.productionValidation3',
                )}
                sx={{
                  width: '100%',
                }}
              />
            </Grid>
          </Grid>
        </FormTab>
      </TabbedForm>
    </Edit>
  )
}

export default FixtureEdit
