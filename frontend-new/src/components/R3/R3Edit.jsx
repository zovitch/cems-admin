/**
 * R3Edit Component
 *
 * A React Admin edit component for modifying R3 repair records.
 * Features include:
 * - Tabbed form interface for failure and repair information
 * - Machine selection with localized designation
 * - Repair status and duration tracking
 * - Permission-based field access control:
 *   - Engineer-specific fields
 *   - Admin-only fields
 * - Related R3s display in side panel
 * - Automatic repair completion status updates
 * - Required field validation
 * - Custom styling and layout
 * - Integration with various utility components:
 *   - RepairStatus
 *   - RepairDuration
 *   - Caption
 *   - FootnoteRepairCompleted
 *
 * @component
 */

import {
  Edit,
  ReferenceInput,
  TextInput,
  DateTimeInput,
  useGetIdentity,
  usePermissions,
  BooleanInput,
  AutocompleteInput,
  SelectInput,
  WithRecord,
  NumberInput,
  required,
  TabbedForm,
  FormTab,
  useLocaleState,
  useTranslate,
} from 'react-admin'

import { PageTitle } from './PageTitle'
import { Caption } from '../../layout/Caption'
import { EditToolbar } from '../../layout/EditToolbar'
import { FootnoteRepairCompleted } from '../../layout/FootnoteRepairCompleted'

import { filterToQuery } from '../../layout/filterToQuery'
import { RepairStatus } from '../../layout/RepairStatus'
import { RepairDuration } from '../../layout/RepairDuration'
import { RelatedR3s } from '../../layout/RelatedR3s'

function R3Edit() {
  const [locale] = useLocaleState()
  const translate = useTranslate()

  const { identity, isLoading: identityLoading } = useGetIdentity()
  const { permissions, isLoading: permissionsLoading } = usePermissions()

  const transform = (r3Data) => {
    return {
      ...r3Data,
      r3Completed:
        Boolean(r3Data.engCompleted) && Boolean(r3Data.applicantValidationDate),
      engCompleted:
        permissions &&
        permissions.isEngineer &&
        Boolean(r3Data.engineeringRepairDate),
    }
  }

  return identityLoading || permissionsLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Edit
      title={<PageTitle />}
      transform={transform}
      aside={<WithRecord render={() => <RelatedR3s source='machine_id' />} />}
    >
      <TabbedForm
        toolbar={<EditToolbar />}
        variant='outlined'
        sx={{
          border: '2px solid HotPink',
        }}
      >
        <FormTab label={`resources.r3s.fields.failureExplanation`}>
          <div
            style={{
              display: 'flex',
              gap: '0.5rem',
              alignItems: 'center',
            }}
          >
            <ReferenceInput
              source='machine_id'
              reference='machines'
              filter={{ machineOnline: true }}
            >
              <AutocompleteInput
                source='machine_id'
                style={{ width: '500px' }}
                filterToQuery={filterToQuery('machineNumber')}
                validate={required()}
                label={translate('resources.machines.fields.machineNumber')}
                optionText={(choice) => `${choice.machineNumber}`}
              />
            </ReferenceInput>
            <RepairStatus />
            <RepairDuration />
          </div>

          <ReferenceInput
            source='machine_id'
            reference='machines'
            filter={{ machineOnline: true }}
          >
            <AutocompleteInput
              source='machine_id'
              style={{ width: '500px' }}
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
          <div
            style={{
              display: 'flex',
              gap: '1rem',
            }}
          >
            <NumberInput
              source='r3Number'
              disabled={permissions && permissions.isAdmin ? false : true}
              validate={required()}
            />
            <ReferenceInput
              source='applicant_id'
              reference='profiles'
              // sort={{ field: 'name', order: 'ASC' }}
              sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
            >
              <AutocompleteInput
                disabled={
                  permissions && (permissions.isAdmin || permissions.isEngineer)
                    ? false
                    : true
                }
                filterToQuery={filterToQuery('name')}
                style={{ width: '212px' }}
                validate={required()}
              ></AutocompleteInput>
            </ReferenceInput>
          </div>
          <div
            style={{
              display: 'flex',
              gap: '1rem',
            }}
          >
            <TextInput source='remark' />
            <DateTimeInput
              source='r3Date'
              locales='zh-CN'
              validate={required()}
            />
          </div>
          <ReferenceInput
            source='failureCode_id'
            reference='failurecodes'
            sort={{ field: 'code', order: 'ASC' }}
          >
            <SelectInput style={{ width: '500px' }} validate={required()} />
          </ReferenceInput>

          <TextInput
            source={`failureExplanation`}
            multiline
            style={{ width: '500px' }}
          />
          <Caption />
          <FootnoteRepairCompleted />
        </FormTab>
        <FormTab label={`resources.r3s.fields.repairExplanation`}>
          <ReferenceInput
            source='repairEngineer_id'
            reference='profiles'
            filter={{ isEngineer: true }}
            // sort={{ field: 'name', order: 'ASC' }}
            sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
          >
            <AutocompleteInput
              disabled={permissions && !permissions.isEngineer}
              filterToQuery={filterToQuery('name')}
              style={{ width: '500px' }}
            />
          </ReferenceInput>
          <TextInput
            source='estimatedRepairTime'
            disabled={permissions && !permissions.isEngineer}
            style={{ width: '500px' }}
          />
          <ReferenceInput
            source='repairCode_id'
            reference='repaircodes'
            sort={{ field: 'code', order: 'ASC' }}
          >
            <SelectInput
              style={{ width: '500px' }}
              disabled={permissions && !permissions.isEngineer}
            />
          </ReferenceInput>
          <TextInput
            multiline
            style={{ width: '500px' }}
            source={`repairExplanation`}
            disabled={permissions && !permissions.isEngineer}
          />
          <Caption />

          <BooleanInput
            disabled={permissions && !permissions.isEngineer}
            source='maintenanceOilWaste'
          />
          <BooleanInput
            disabled={permissions && !permissions.isEngineer}
            source='maintenancePlasticAndMetalWaste'
          />
          <BooleanInput
            disabled={permissions && !permissions.isEngineer}
            source='maintenanceSpareParts'
          />
          <FootnoteRepairCompleted />
        </FormTab>

        <FormTab label={`resources.r3s.fields.analysisExplanation`}>
          <ReferenceInput
            source='repairEngineer_id'
            reference='profiles'
            filter={{ isEngineer: true }}
            // sort={{ field: 'name', order: 'ASC' }}
            sort={{ field: 'isActive', order: 'DESC' }} // active (true) first, inactive (false) after
          >
            <AutocompleteInput
              disabled={permissions && !permissions.isEngineer}
              filterToQuery={filterToQuery('name')}
              style={{ width: '500px' }}
            />
          </ReferenceInput>
          <ReferenceInput
            source='analysisCode_id'
            reference='analysiscodes'
            sort={{ field: 'code', order: 'ASC' }}
          >
            <SelectInput
              disabled={permissions && !permissions.isEngineer}
              style={{ width: '500px' }}
            />
          </ReferenceInput>

          <TextInput
            multiline
            style={{ width: '500px' }}
            source={`analysisExplanation`}
            disabled={permissions && !permissions.isEngineer}
          />
          <Caption />

          <DateTimeInput
            disabled={permissions && !permissions.isEngineer}
            source='engineeringRepairDate'
            locales='zh-CN'
          />

          <WithRecord
            render={(record) => (
              <DateTimeInput
                source='applicantValidationDate'
                locales='zh-CN'
                disabled={
                  (permissions && permissions.isAdmin) ||
                  record.applicant_id === identity.profile_id
                    ? false
                    : true
                }
              />
            )}
          />
          <FootnoteRepairCompleted />
        </FormTab>
      </TabbedForm>
    </Edit>
  )
}

export default R3Edit
