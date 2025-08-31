/**
 * @file ManufacturerShow.jsx
 * @description Component for displaying detailed information about a manufacturer.
 *
 * This component provides a detail view with the following features:
 * - Display of manufacturer information:
 *   - Name in English
 *   - Name in Chinese
 * - Custom page title display
 * - Related machines display in aside panel
 *
 * The component uses React-Admin's Show and SimpleShowLayout components
 * and integrates with the RelatedMachines component to show associated equipment.
 */

import { Show, SimpleShowLayout, TextField, WithRecord } from 'react-admin'

import { PageTitle } from './PageTitle'

import { RelatedMachines } from '../../layout/RelatedMachines'

function ManufacturerShow() {
  return (
    <Show
      title={<PageTitle />}
      aside={
        <WithRecord
          render={() => <RelatedMachines target='manufacturer_id' />}
        />
      }
    >
      <SimpleShowLayout>
        <TextField source={`name`} />
        <TextField source={`nameCN`} />
      </SimpleShowLayout>
    </Show>
  )
}

export default ManufacturerShow
