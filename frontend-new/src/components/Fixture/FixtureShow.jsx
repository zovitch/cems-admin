/**
 * @file FixtureShow.jsx
 * @description Component that displays detailed information about a fixture in a read-only view.
 *
 * This component leverages react-admin's Show component to display fixture data in a structured layout.
 * It organizes fixture information in a two-column grid layout:
 * - Left column (4 units): Contains basic fixture information including status, applicant details,
 *   engineering information, and dates
 * - Right column (8 units): Contains the U8 number and part drawing information in a tabular format
 *
 * The component includes:
 * - Status visualization with ProgressWithLabel
 * - Reference fields for linked entities (profiles, manufacturers, etc.)
 * - Date formatting with localization
 * - Priority display with translation support
 * - Critical flag visualization with icon
 *
 * @returns {JSX.Element} The fixture detail view
 */
import {
  ArrayField,
  BooleanField,
  Datagrid,
  DateField,
  NumberField,
  ReferenceField,
  SelectField,
  Show,
  SimpleShowLayout,
  TextField,
  useTranslate,
  WithRecord,
} from 'react-admin'
import { Divider, Grid, Typography } from '@mui/material'
import PriorityHighIcon from '@mui/icons-material/PriorityHigh'

import { PageTitle } from './PageTitle'
import { ProgressWithLabel } from '../../layout/ProgressWithLabel'

const FixtureShow = () => {
  const translate = useTranslate()

  const Priority = [
    { id: 'High', name: translate('myroot.priority.high') },
    { id: 'Medium', name: translate('myroot.priority.medium') },
    { id: 'Low', name: translate('myroot.priority.low') },
  ]

  return (
    <Show title={<PageTitle />}>
      <Grid container direction='row' spacing={2}>
        <Grid item xs={12} sm={4}>
          <SimpleShowLayout>
            <TextField source='fxrNumber' />
            <SelectField source='priority' choices={Priority} />
            <BooleanField
              source='isCriticalForProduction'
              TrueIcon={PriorityHighIcon}
              FalseIcon={''}
              sx={{
                color: (theme) => theme.palette.error.main,
              }}
              label={translate('resources.fixtures.customFields.critical')}
            />
            <TextField source='trackingNumber' />
            <ReferenceField
              link={false}
              source='fixtureStatus_id'
              reference='fixture-statuses'
            >
              <WithRecord
                render={(record) => {
                  return (
                    <ProgressWithLabel value={record.code} name={record.name} />
                  )
                }}
              />
            </ReferenceField>

            <ReferenceField
              source='applicant_id'
              reference='profiles'
              link={false}
            />
            <ReferenceField
              source='applicantApprovedBy_id'
              reference='profiles'
              link={false}
            />
            <DateField source='applicationDate' locales={'zh-CN'} />
            <ReferenceField
              source='methodsEngineer_id'
              reference='profiles'
              link={false}
            />
            <BooleanField source='feasibility' />
            <ReferenceField
              source='methodsApproval_id'
              reference='profiles'
              link={false}
            />
            <TextField source='purpose' />
            <TextField source='productType' />
            <TextField source='fixtureName' />
            <TextField source='fixtureDrawingNumber' />
            <NumberField source='quantityOfFixture' />
            <TextField source='requirements' />
            <TextField source='fixtureValidationNumber' />
            <ReferenceField
              source='supplier_id'
              reference='manufacturers'
              link={false}
            />
            <TextField source='investmentNumber' />
            <TextField source='stECRNNumber' label='ST/ECRN No.' />
            <DateField source='expectedDate' locales={'zh-CN'} />
            <DateField source='purchaseETA' locales={'zh-CN'} />
            <DateField
              source='estimatedDeliveryDate'
              locales={'zh-CN'}
              label='MTD Estimated Delivery Date'
            />
            <DateField source='deliveryDate' locales={'zh-CN'} />
          </SimpleShowLayout>
        </Grid>
        <Grid item xs={12} sm={4}>
          <SimpleShowLayout>
            <TextField source='u8Number' />
            <ArrayField source='partDrawingNumber'>
              <Datagrid bulkActionButtons={false}>
                <TextField source='partDescription' />
                <TextField source='partDrawingNumber' />
                <TextField source='unit' />
                <TextField source='quantity' />
                <TextField source='leadtime' />
                <TextField source='remark' />
              </Datagrid>
            </ArrayField>
          </SimpleShowLayout>
        </Grid>
        <Grid item xs={12} sm={4}>
          <SimpleShowLayout>
            <Typography variant='h6' gutterBottom>
              {translate('resources.fixtures.tabs.validation1')}
            </Typography>

            <TextField source='validation1Comments' />
            <DateField source='validation1Date' locales={'zh-CN'} />
            <ReferenceField
              source='validation1Engineer_id'
              reference='profiles'
              link={false}
            />

            <Divider />

            <Typography variant='h6' gutterBottom>
              {translate('resources.fixtures.tabs.validation2')}
            </Typography>

            <TextField source='productionFeedback2' />
            <TextField source='productionFeedback2Date' />
            <ReferenceField
              source='validation2ProductionFeedback_id'
              reference='profiles'
              link={false}
            />

            <Divider />

            <Typography variant='h6' gutterBottom>
              {translate('resources.fixtures.tabs.validation3')}
            </Typography>

            <TextField source='productionValidation3' />
            <TextField source='productionValidation3Date' />
            <ReferenceField
              source='validation3Production_id'
              reference='profiles'
              link={false}
            />
          </SimpleShowLayout>
        </Grid>
      </Grid>
    </Show>
  )
}

export default FixtureShow
