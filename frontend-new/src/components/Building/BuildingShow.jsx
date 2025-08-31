/**
 * BuildingShow Component
 *
 * This component displays detailed information about a building repair request.
 * It utilizes react-admin components to show a structured view of repair data.
 *
 * Features:
 * - Displays repair request details like problem explanation, applicant info, dates
 * - Shows repair engineer information and their opinion
 * - Includes repair status indicator
 * - Provides contextual legend for repair building information
 *
 * @component
 * @returns {JSX.Element} The rendered building repair details view
 */
import {
  Show,
  SimpleShowLayout,
  TextField,
  ReferenceField,
  DateField,
} from 'react-admin'

import { PageTitle } from './PageTitle'

import { RepairBuildingLegend } from '../../layout/RepairBuildingLegend'
import { RepairStatus } from '../../layout/RepairStatus'

function BuildingShow() {
  return (
    <Show title={<PageTitle />}>
      <SimpleShowLayout
        sx={{
          border: '2px solid BurlyWood',
        }}
      >
        <div
          style={{
            display: 'flex',
            gap: '0.5rem',
            alignItems: 'center',
          }}
        >
          <TextField source='problemExplanation' />
          <RepairStatus />
        </div>
        <ReferenceField
          source='applicant_id'
          reference='profiles'
        ></ReferenceField>
        <DateField source='applicationDate' locales='zh-CN' />
        <TextField source='requirement' />
        <TextField source='reason' />
        <DateField source='expectedDate' locales='zh-CN' />
        <ReferenceField
          source='repairEngineer_id'
          reference='profiles'
        ></ReferenceField>
        <TextField source='engineeringOpinion' />
        <TextField source='estimatedRepairTime' />

        <TextField source={`repairExplanation`} />

        <DateField source='engineeringRepairDate' locales='zh-CN' />
        <DateField source='applicantValidationDate' locales='zh-CN' />
        <TextField source='remark' />
      </SimpleShowLayout>
      <RepairBuildingLegend />
    </Show>
  )
}
export default BuildingShow
