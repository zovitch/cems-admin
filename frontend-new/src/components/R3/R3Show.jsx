/**
 * R3Show Component
 *
 * A React Admin show component for displaying detailed R3 repair record information.
 * Features include:
 * - Comprehensive display of repair record details:
 *   - Basic information (R3 number, machine, dates)
 *   - Failure and repair codes
 *   - Engineer assignments and explanations
 *   - Maintenance details and waste tracking
 *   - Analysis information
 * - Related R3s display in side panel
 * - Custom styling with status indicators
 * - Repair status and duration tracking
 * - Machine repair legend
 * - Localized date displays
 * - Clickable references to related records
 *
 * @component
 */

import {
  Show,
  TextField,
  ReferenceField,
  DateField,
  BooleanField,
  SimpleShowLayout,
  WithRecord,
} from 'react-admin'

import { PageTitle } from './PageTitle'

import { RepairMachineLegend } from '../../layout/RepairMachineLegend'
import { RepairStatus } from '../../layout/RepairStatus'
import { RepairDuration } from '../../layout/RepairDuration'
import { RelatedR3s } from '../../layout/RelatedR3s'

function R3Show() {
  return (
    <Show
      title={<PageTitle />}
      aside={<WithRecord render={() => <RelatedR3s source='machine_id' />} />}
    >
      <SimpleShowLayout
        sx={{
          border: '2px solid HotPink',
        }}
      >
        <RepairStatus label={`resources.r3s.customFields.statusR3s`} />
        <RepairDuration />

        <TextField
          source='r3Number'
          style={{
            fontSize: '1.2rem',
            fontWeight: 'bold',
          }}
        />

        <ReferenceField source='machine_id' reference='machines' link='show' />

        <TextField source='remark' />
        <DateField source='r3Date' locales='zh-CN' />
        <ReferenceField
          source='applicant_id'
          reference='profiles'
          link='show'
        ></ReferenceField>
        <ReferenceField
          source='failureCode_id'
          reference='failurecodes'
          link='show'
        ></ReferenceField>
        <TextField source={`failureExplanation`} />
        <ReferenceField
          source='repairEngineer_id'
          reference='profiles'
          link='show'
        ></ReferenceField>
        <DateField source='engineeringRepairDate' locales='zh-CN' />
        <DateField source='applicantValidationDate' locales='zh-CN' />

        <TextField source='estimatedRepairTime' />
        <ReferenceField
          source='repairCode_id'
          reference='repaircodes'
          link='show'
        ></ReferenceField>
        <TextField source={`repairExplanation`} />
        <BooleanField source='maintenanceOilWaste' />
        <BooleanField source='maintenancePlasticAndMetalWaste' />
        <BooleanField source='maintenanceSpareParts' />
        <DateField source='engineeringRepairDate' locales='zh-CN' />
        <DateField source='applicantValidationDate' locales='zh-CN' />

        <ReferenceField
          source='analysisCode_id'
          reference='analysiscodes'
          link='show'
        ></ReferenceField>
        <TextField source={`analysisExplanation`} />
        <DateField source='engineeringRepairDate' locales='zh-CN' />
        <DateField source='applicantValidationDate' locales='zh-CN' />
      </SimpleShowLayout>

      <RepairMachineLegend />
    </Show>
  )
}
export default R3Show
