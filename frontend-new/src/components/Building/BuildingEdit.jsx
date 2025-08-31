/**
 * @file BuildingEdit.jsx - Component for editing building repair requests
 * @module components/Building/BuildingEdit
 *
 * @description This component provides a form to edit building repair requests.
 * It includes fields for applicant information, problem details, repair requirements,
 * engineering opinions, and validation dates. Access to certain fields is controlled
 * by user permissions (admin, engineer, or applicant).
 *
 * @requires react-admin - Various components for the admin interface
 * @requires PageTitle - Custom title component for the edit page
 * @requires EditToolbar - Custom toolbar for edit forms
 * @requires Caption - Custom caption component for form sections
 * @requires filterToQuery - Helper function for filtering autocomplete inputs
 * @requires FootnoteRepairCompleted - Component to display footnote for completed repairs
 * @requires RepairStatus - Component to display repair status
 *
 * @function BuildingEdit
 * @returns {JSX.Element} A React Admin Edit form for building repair requests
 *
 * The form includes:
 * - Applicant selection (disabled for non-admin/non-engineer users)
 * - Repair status indicator
 * - Application date
 * - Problem explanation
 * - Requirements and reasons
 * - Expected completion date
 * - Engineer assignment (for engineers only)
 * - Engineering opinions and repair details (for engineers only)
 * - Repair completion dates
 * - Applicant validation (for the applicant or admin only)
 *
 * The component also includes a transform function that sets the 'interventionCompleted'
 * flag based on whether the applicant has validated the repair.
 */

import {
  Edit,
  SimpleForm,
  ReferenceInput,
  TextInput,
  DateTimeInput,
  useGetIdentity,
  usePermissions,
  AutocompleteInput,
  WithRecord,
  required,
} from 'react-admin'

import { PageTitle } from './PageTitle'
import { EditToolbar } from '../../layout/EditToolbar'
import { Caption } from '../../layout/Caption'
import { filterToQuery } from '../../layout/filterToQuery'
import { FootnoteRepairCompleted } from '../../layout/FootnoteRepairCompleted'

import { RepairStatus } from '../../layout/RepairStatus'

function BuildingEdit() {
  const { identity, isLoading: identityLoading } = useGetIdentity()
  const { permissions, isLoading: permissionsLoading } = usePermissions()

  const transform = (buildingData) => {
    return {
      ...buildingData,
      interventionCompleted:
        // Boolean(buildingData.engineeringRepairDate) && // so this field is not available in the form if the user is not engineer, so we change the logic to the following
        // a intervention is completed if the application provides the applicantValidationDate
        Boolean(buildingData.applicantValidationDate),
    }
  }

  return identityLoading || permissionsLoading ? (
    <div>Waiting for identification...</div>
  ) : (
    <Edit transform={transform} title={<PageTitle />}>
      <SimpleForm
        sx={{
          border: '2px solid BurlyWood',
        }}
        toolbar={<EditToolbar />}
      >
        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'center',
          }}
        >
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
              style={{ width: '212px' }}
              validate={required()}
            ></AutocompleteInput>
          </ReferenceInput>
          <RepairStatus />
        </div>
        <DateTimeInput
          source='applicationDate'
          locales='zh-CN'
          validate={required()}
        />
        <TextInput
          source='problemExplanation'
          multiline
          style={{ width: '500px' }}
        />
        <Caption />
        <TextInput source='requirement' sx={{ width: 500 }} multiline />
        <Caption />
        <TextInput source='reason' sx={{ width: 500 }} multiline />
        <Caption />
        <DateTimeInput source='expectedDate' />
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
        <TextInput source='engineeringOpinion' sx={{ width: 500 }} multiline />
        <Caption />
        <TextInput
          source='estimatedRepairTime'
          disabled={permissions && !permissions.isEngineer}
          style={{ width: '500px' }}
        />
        <TextInput
          multiline
          style={{ width: '500px' }}
          source={`repairExplanation`}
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
        {/* <BooleanInput source='interventionCompleted' /> */}
        <TextInput source='remark' style={{ width: '500px' }} />
        <FootnoteRepairCompleted />
      </SimpleForm>
    </Edit>
  )
}

export default BuildingEdit
