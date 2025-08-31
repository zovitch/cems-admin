/**
 * @file AnalysiscodeShow.jsx
 * @description Component that displays the details of a single Analysis code record.
 * Uses react-admin's Show component to render a view with code and name fields.
 *
 * @requires react-admin
 * @requires ./PageTitle
 */

import { NumberField, Show, SimpleShowLayout, TextField } from 'react-admin'

import { PageTitle } from './PageTitle'

function AnalysiscodeShow() {
  return (
    <Show title={<PageTitle />}>
      <SimpleShowLayout>
        <NumberField source='code' />
        <TextField source='name' />
      </SimpleShowLayout>
    </Show>
  )
}

export default AnalysiscodeShow
