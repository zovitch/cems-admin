/**
 * RelatedMachines component displays a list of related machines in a table format.
 *
 * This component fetches machines related to a specific entity and renders them in a
 * React-Admin Datagrid with pagination. The component displays a loading indicator
 * while data is being fetched. It only shows machines that are online.
 *
 * @component
 * @param {Object} props - Component props
 * @param {string} [props.source='id'] - The source field name to use for the relationship
 * @param {string} props.target - The target field name that links to the related machines
 *
 * @returns {JSX.Element} A Box component containing a divider with label and either
 * a loading indicator or a table of related machines with pagination
 *
 * @example
 * // Display machines related to the current component
 * <RelatedMachines source="id" target="componentId" />
 */

import {
  Datagrid,
  Pagination,
  ReferenceManyField,
  TextField,
  useGetMany,
  useLocaleState,
  useTranslate,
} from 'react-admin'

import PropTypes from 'prop-types'

import { Box, Chip, Divider, LinearProgress } from '@mui/material/'

export function RelatedMachines({ source = 'id', target }) {
  const [locale] = useLocaleState()
  const translate = useTranslate()

  // fetch the machines related
  const { isLoading } = useGetMany('machines', {
    target,
    source,
    sort: { field: 'machineNumber', order: 'ASC' },
    allowEmpty: true,
  })

  return (
    <Box
      sx={{
        marginLeft: '1rem',
      }}
    >
      <Divider>
        <Chip
          label={translate('resources.machines.customFields.relatedMachines')}
        ></Chip>
      </Divider>

      {isLoading ? (
        <LinearProgress />
      ) : (
        <ReferenceManyField
          reference='machines'
          target={target}
          source={source}
          allowEmpty={true}
          pagination={<Pagination />}
          perPage={10}
          filter={{ machineOnline: true }}
        >
          <Datagrid bulkActionButtons={false} rowClick='show'>
            <TextField source='machineNumber' />
            <TextField
              source={locale === 'cn' ? 'designationCN' : 'designation'}
            />
          </Datagrid>
        </ReferenceManyField>
      )}
    </Box>
  )
}

RelatedMachines.propTypes = {
  source: PropTypes.string,
  target: PropTypes.string.isRequired,
}
