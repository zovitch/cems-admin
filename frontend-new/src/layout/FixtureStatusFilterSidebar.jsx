/**
 * FixtureStatusFilterSidebar Component
 *
 * A sidebar component that displays a list of fixture status filters.
 * This component fetches fixture statuses from the API and renders them
 * as clickable filter items with progress indicators.
 *
 * The component is designed to be used in the React Admin framework
 * to allow users to filter fixtures by their status.
 *
 * @returns {JSX.Element} A card containing filter items for fixture statuses
 * with loading and error handling.
 */

import { FilterList, FilterListItem, Loading, useGetList } from 'react-admin'

import { Card, CardContent, Box } from '@mui/material'
import FilterAltIcon from '@mui/icons-material/FilterAlt'
import { ProgressWithLabel } from './ProgressWithLabel'

export function FixtureStatusFilterSidebar() {
  const { data, isLoading, error } = useGetList('fixture-statuses', {
    sort: { code: 'ASC' },
  })

  if (isLoading) {
    return <Loading />
  }
  if (error) {
    return <p>Error: {error}</p>
  }

  return (
    <Card
      sx={{
        // order: -1, //uncomment to show on the left
        mr: 2,
        mt: '64px',
        width: 300,
      }}
    >
      <CardContent
        sx={{
          padding: '0px',
          '&:first-of-type': {
            paddingTop: 2,
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <FilterAltIcon /> Status Filter
        </Box>

        <FilterList>
          {data.map((status) => {
            const label = (
              <ProgressWithLabel value={status.code} name={status.name} />
            )

            return (
              <FilterListItem
                key={status.id}
                label={label}
                value={{ fixtureStatus_id: status.id }}
              />
            )
          })}
        </FilterList>
      </CardContent>
    </Card>
  )
}
