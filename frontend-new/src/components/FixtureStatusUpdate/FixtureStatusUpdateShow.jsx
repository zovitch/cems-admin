/**
 * @file FixtureStatusUpdateShow.jsx - Detail view component for fixture status updates
 * @module components/FixtureStatusUpdate/FixtureStatusUpdateShow
 * @description Displays a detailed view of a fixture status update in a two-column layout.
 * The left column shows the fixture's basic information, status, approvals, dates, and other metadata.
 * The right column displays additional information including the U8 number and part drawing details in a tabular format.
 *
 * @requires react-admin
 * @requires @mui/material
 * @requires ./PageTitle
 * @requires ../../layout/ProgressWithLabel
 *
 * @exports FixtureStatusUpdateShow - React component for displaying fixture status update details
 */
import {
  ArrayField,
  BooleanField,
  Datagrid,
  DateField,
  NumberField,
  ReferenceField,
  Show,
  SimpleShowLayout,
  TextField,
  WithRecord,
} from 'react-admin'
import { Grid } from '@mui/material'

import { PageTitle } from './PageTitle'
import { ProgressWithLabel } from '../../layout/ProgressWithLabel'

const FixtureStatusUpdateShow = () => {
  return (
    <Show title={<PageTitle />}>
      <Grid container direction='row' spacing={2}>
        <Grid item xs={12} sm={4}>
          <SimpleShowLayout>
            <TextField source='fxrNumber' />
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
            <DateField source='estimatedDeliveryDate' locales={'zh-CN'} />
            <DateField source='deliveryDate' locales={'zh-CN'} />
          </SimpleShowLayout>
        </Grid>
        <Grid item xs={12} sm={8}>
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
      </Grid>
    </Show>
  )
}

export default FixtureStatusUpdateShow
