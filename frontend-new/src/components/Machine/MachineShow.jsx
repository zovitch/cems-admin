/**
 * @file MachineShow.jsx
 * @description Component for displaying detailed information about a machine.
 *
 * This component provides a comprehensive detail view with the following features:
 * - Display of all machine information:
 *   - Basic details (machine number, quality number, designation)
 *   - Category and location information with links
 *   - Dates (acquisition, manufacturing, retirement)
 *   - Manufacturer details with language support
 *   - Financial information (investment, cost center, price)
 *   - Tracking numbers (AFA, RFA, DFA)
 * - Visual warning for retired equipment
 * - Related R3s display in aside panel
 * - Calculated downtime information
 * - Language-aware field display (CN/EN)
 *
 * The component uses a custom styled border and integrates with
 * the translation system for multilingual support.
 */

import {
  DateField,
  Show,
  TextField,
  ReferenceField,
  WithRecord,
  NumberField,
  useTranslate,
  useLocaleState,
  WrapperField,
  SimpleShowLayout,
} from 'react-admin'

import {
  Typography,
  // Box
} from '@mui/material'

import { PageTitle } from './PageTitle'

import { RelatedR3s } from '../../layout/RelatedR3s'
import { CalulatedDownTime } from '../../layout/CalculatedDownTime'

function MachineShow() {
  const [locale] = useLocaleState()
  const translate = useTranslate()

  return (
    <Show
      title={<PageTitle />}
      aside={<WithRecord render={() => <RelatedR3s />} />}
    >
      <SimpleShowLayout
        sx={{
          border: '2px solid darkseagreen',
        }}
      >
        <WithRecord
          render={(record) =>
            record.retiredDate && (
              <Typography
                style={{
                  color: 'Crimson',
                  fontWeight: 'bold',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  border: '2px solid Crimson',
                  padding: '0.5rem',
                  borderRadius: '0.5rem',
                  backgroundColor: 'rgba(255, 0, 0, 0.1)',
                  margin: '0.5rem 0',
                  width: 'fit-content',
                  fontSize: '1.2rem',
                }}
              >
                {translate('resources.machines.customFields.equipmentDFA')}
              </Typography>
            )
          }
        />

        <TextField source='machineNumber' />
        <TextField source='qualityNumber' />

        <TextField source={locale === 'cn' ? 'designationCN' : 'designation'} />

        <ReferenceField source='category_id' reference='categories' link='show'>
          <WrapperField>
            <TextField source='code' /> - <TextField source={`description`} />
          </WrapperField>
        </ReferenceField>
        <ReferenceField source='location_id' reference='locations' link='show'>
          <TextField source={`name`} />
        </ReferenceField>

        <DateField source='acquiredDate' locales='zh-CN' />
        <DateField source='manufacturingDate' locales='zh-CN' />

        <ReferenceField
          source='manufacturer_id'
          reference='manufacturers'
          link='show'
        >
          <TextField source={locale === 'cn' ? 'nameCN' : 'name'} />
        </ReferenceField>
        <TextField source='model' />
        <TextField source='serialNumber' />

        <TextField source='investmentNumber' />

        <TextField source='costCenter' />

        <TextField source='currency' />
        <NumberField source='purchasedPrice' />

        <TextField source='comment' />

        <TextField source='afaNumber' />
        <TextField source='rfaNumber' />
        <TextField source='dfaNumber' />

        <DateField source='retiredDate' locales='zh-CN' />

        {/* <WithRecord
          render={(record) => (
            <Box>
              <img
                src={`/equipment_pictures/${record.machineNumber}.jpg`}
                alt='machine preview'
                style={{
                  maxWidth: '50%',
                  maxHeight: '50%',
                  objectFit: 'contain',
                }}
              />
            </Box>
          )}
        /> */}

        <CalulatedDownTime />
      </SimpleShowLayout>
    </Show>
  )
}

export default MachineShow
