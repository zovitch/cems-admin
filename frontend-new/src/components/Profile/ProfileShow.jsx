/**
 * ProfileShow Component
 *
 * A React Admin show component that displays detailed user profile information.
 * Features include:
 * - Main profile information display (name, email)
 * - Permission-based visibility of admin fields
 * - Aside component showing:
 *   - R3 repairs assigned to engineer (if user is an engineer)
 *   - Building interventions assigned to engineer
 *   - R3 repairs created by the user
 *   - Building interventions created by the user
 * - Status indicators and duration tracking for repairs
 * - Localized date displays
 * - Custom styling for different repair types
 *
 * The component includes two main sections:
 * 1. Profile details in the main area
 * 2. Related repairs and interventions in the aside panel
 *
 * @component
 */

import {
  Show,
  SimpleShowLayout,
  TextField,
  ReferenceField,
  BooleanField,
  usePermissions,
  Datagrid,
  List,
  WithRecord,
  DateField,
  useTranslate,
} from 'react-admin'

import { Stack } from '@mui/material/'

import { Typography } from '@mui/material/'
import { RepairStatus } from '../../layout/RepairStatus'
import { RepairDuration } from '../../layout/RepairDuration'

const Aside = () => {
  const translate = useTranslate()
  return (
    <Stack
      direction='column'
      spacing={2}
      sx={{
        marginLeft: '1em',
      }}
    >
      <WithRecord
        render={(record) => {
          return (
            record.isEngineer && (
              <>
                <Typography
                  variant='h6'
                  style={{
                    color: 'rgba(0, 0, 0, 0.54)',
                    marginLeft: '1rem',
                  }}
                >
                  {translate('resources.profiles.customFields.r3Assigned')}
                </Typography>

                <Stack direction='row' spacing={2}>
                  <List
                    resource='r3s'
                    filter={{
                      repairEngineer_id: record.id,
                      r3Completed: false,
                    }}
                    actions={false}
                    pagination={false}
                    sort={{ field: 'r3Date', order: 'DESC' }}
                    title=' '
                    empty={false}
                  >
                    <Datagrid
                      bulkActionButtons={false}
                      rowClick='show'
                      sx={{
                        border: '2px solid HotPink',
                      }}
                    >
                      <RepairStatus
                        label={translate(
                          'resources.r3s.customFields.statusR3s',
                        )}
                      />
                      <RepairDuration
                        label={translate(
                          'resources.r3s.customFields.repairDuration',
                        )}
                      />
                      <TextField source='r3Number' />
                      <DateField source='r3Date' locales='zh-CN' />
                    </Datagrid>
                  </List>

                  <List
                    resource='buildings'
                    filter={{
                      repairEngineer_id: record.id,
                      interventionCompleted: false,
                    }}
                    actions={false}
                    pagination={false}
                    sort={{ field: 'applicationDate', order: 'DESC' }}
                    title=' '
                    empty={false}
                  >
                    <Datagrid
                      bulkActionButtons={false}
                      rowClick='show'
                      sx={{
                        border: '2px solid BurlyWood',
                      }}
                    >
                      <RepairStatus
                        label={translate(
                          'resources.r3s.customFields.statusR3s',
                        )}
                      />
                      <RepairDuration
                        label={translate(
                          'resources.r3s.customFields.repairDuration',
                        )}
                      />
                      <TextField source='problemExplanation' />
                      <DateField source='applicationDate' locales='zh-CN' />
                    </Datagrid>
                  </List>
                </Stack>
                <br />
                <br />
              </>
            )
          )
        }}
      />

      <WithRecord
        render={(record) => {
          return (
            <>
              <Typography
                variant='h6'
                style={{
                  color: 'rgba(0, 0, 0, 0.54)',
                  marginLeft: '1rem',
                }}
              >
                {translate('resources.profiles.customFields.r3Created')}
              </Typography>

              <Stack direction='row' spacing={2}>
                <List
                  resource='r3s'
                  filter={{ applicant_id: record.id, r3Completed: false }}
                  actions={false}
                  pagination={false}
                  sort={{ field: 'r3Date', order: 'DESC' }}
                  title=' '
                  empty={false}
                >
                  <Datagrid
                    bulkActionButtons={false}
                    rowClick='show'
                    sx={{
                      border: '2px solid HotPink',
                    }}
                  >
                    <RepairStatus
                      label={translate('resources.r3s.customFields.statusR3s')}
                    />
                    <RepairDuration
                      label={translate(
                        'resources.r3s.customFields.repairDuration',
                      )}
                    />
                    <TextField source='r3Number' />
                    <DateField source='r3Date' locales='zh-CN' />
                  </Datagrid>
                </List>
                <List
                  resource='buildings'
                  filter={{
                    applicant_id: record.id,
                    interventionCompleted: false,
                  }}
                  actions={false}
                  pagination={false}
                  sort={{ field: 'applicationDate', order: 'DESC' }}
                  title=' '
                  empty={false}
                >
                  <Datagrid
                    bulkActionButtons={false}
                    rowClick='show'
                    sx={{
                      border: '2px solid BurlyWood',
                    }}
                  >
                    <RepairStatus
                      label={translate('resources.r3s.customFields.statusR3s')}
                    />
                    <RepairDuration
                      label={translate(
                        'resources.r3s.customFields.repairDuration',
                      )}
                    />
                    <TextField source='problemExplanation' />
                    <DateField source='applicationDate' locales='zh-CN' />
                  </Datagrid>
                </List>
              </Stack>
            </>
          )
        }}
      />
    </Stack>
  )
}

const ProfileShow = () => {
  const { isLoading, permissions } = usePermissions()

  return isLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Show aside={<Aside />}>
      <SimpleShowLayout>
        <TextField source='name' />
        <ReferenceField source='user_id' reference='users'>
          <TextField source='email' />
        </ReferenceField>

        {permissions && permissions.isAdmin ? (
          <BooleanField source='isActive' />
        ) : null}
        {permissions && permissions.isAdmin ? (
          <BooleanField source='isEngineer' />
        ) : null}
        {permissions && permissions.isAdmin ? (
          <BooleanField source='isMethods' />
        ) : null}
        {permissions && permissions.isAdmin ? (
          <BooleanField source='isAdmin' />
        ) : null}
      </SimpleShowLayout>
    </Show>
  )
}

export default ProfileShow
