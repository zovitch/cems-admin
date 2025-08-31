/**
 * RelatedR3s Component
 *
 * A component that displays a list of R3 records related to a specific machine.
 * It shows repair status, duration, R3 number, date, and applicant information
 * in a sortable datagrid. The component handles loading states automatically.
 *
 * @component
 *
 * @param {Object} props
 * @param {string} [props.source='id'] - Source field to use as identifier for fetching related R3s
 * @param {node} [props.pagination=<Pagination />] - Pagination component to use
 *
 * @example
 * // Basic usage
 * <RelatedR3s />
 *
 * @example
 * // With custom source field
 * <RelatedR3s source="machine_id" />
 *
 * @example
 * // With custom pagination
 * <RelatedR3s pagination={<Pagination rowsPerPageOptions={[5, 10, 25]} />} />
 *
 * @returns {JSX.Element} A box containing the related R3s datagrid
 */

import {
  ChipField,
  Datagrid,
  DateField,
  Pagination,
  ReferenceField,
  ReferenceManyField,
  TextField,
  useGetMany,
  useTranslate,
} from 'react-admin'

import PropTypes from 'prop-types'

import { RepairStatus } from './RepairStatus'
import { RepairDuration } from './RepairDuration'

import { Box, Chip, Divider, LinearProgress } from '@mui/material/'

// by default the function has the source as id
export function RelatedR3s({ source = 'id', pagination = <Pagination /> }) {
  const translate = useTranslate()

  // fetch the r3s related to the current machine
  const { isLoading } = useGetMany('r3s', {
    target: 'machine_id',
    source,
    sort: { field: 'r3Date', order: 'DESC' },
    allowEmpty: true,
    pagination,
  })

  return (
    <Box
      sx={{
        marginLeft: '1rem',
      }}
    >
      <Divider
        sx={{
          marginBottom: '1rem',
        }}
      >
        <Chip label={translate('resources.r3s.customFields.relatedR3s')} />
      </Divider>
      {isLoading ? (
        <LinearProgress />
      ) : (
        <ReferenceManyField
          reference='r3s'
          target='machine_id'
          source={source}
          sort={{ field: 'r3Date', order: 'DESC' }}
          allowEmpty={true}
          pagination={pagination}
        >
          <Datagrid bulkActionButtons={false} rowClick='show'>
            <RepairStatus
              label={translate('resources.r3s.customFields.statusR3s')}
            />
            <RepairDuration
              label={translate('resources.r3s.customFields.repairDuration')}
            />
            <TextField source='r3Number' />
            <DateField source='r3Date' locales='zh-CN' />
            <ReferenceField
              source='applicant_id'
              reference='profiles'
              link='show'
            >
              <ChipField source='name' />
            </ReferenceField>
          </Datagrid>
        </ReferenceManyField>
      )}
    </Box>
  )
}

RelatedR3s.propTypes = {
  source: PropTypes.string,
  pagination: PropTypes.node,
}
