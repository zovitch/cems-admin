/**
 * @file FixtureStatusShow.jsx
 * @description Component for displaying details of a Fixture Status in the admin interface.
 * Uses React Admin's Show component to display fixture status data.
 */

import { NumberField, Show, SimpleShowLayout, TextField } from 'react-admin'

import { PageTitle } from './PageTitle'

function FixtureStatusShow() {
  return (
    <Show title={<PageTitle />}>
      <SimpleShowLayout>
        <NumberField source='code' />
        <TextField source='name' />
        <TextField source='descriptionCompleted' />
        <TextField source='descriptionActive' />
      </SimpleShowLayout>
    </Show>
  )
}

export default FixtureStatusShow
