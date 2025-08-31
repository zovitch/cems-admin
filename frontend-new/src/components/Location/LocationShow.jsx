/**
 * @file LocationShow.jsx
 * @description Component for displaying detailed information about a location.
 *
 * This component provides a detailed view of a location with the following features:
 * - Displays location name and owner information
 * - Shows related machines in an aside panel
 * - Custom page title display
 *
 * The component uses React-Admin's Show and SimpleShowLayout components for the main content
 * and integrates with a custom RelatedMachines component to display associated machines.
 * The layout is split into main content and an aside panel for better information organization.
 */

import {
  Show,
  SimpleShowLayout,
  ReferenceField,
  TextField,
  WithRecord,
} from 'react-admin'

import { PageTitle } from './PageTitle'

import { RelatedMachines } from '../../layout/RelatedMachines'

function LocationShow() {
  return (
    <Show
      title={<PageTitle />}
      aside={
        <WithRecord render={() => <RelatedMachines target='location_id' />} />
      }
    >
      <SimpleShowLayout>
        <TextField source={`name`} />
        <ReferenceField source='owner_id' reference='profiles' />
      </SimpleShowLayout>
    </Show>
  )
}

export default LocationShow
