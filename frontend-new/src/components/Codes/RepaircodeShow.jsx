/**
 * @fileoverview RepaircodeShow component to display details of a repair code.
 *
 * This component uses react-admin's Show component to display a detailed view of
 * a repair code entity. It shows the code as a number field and the name as a text field.
 *
 * @component
 * @example
 * return (
 *   <RepaircodeShow />
 * )
 */

import { NumberField, Show, SimpleShowLayout, TextField } from 'react-admin'

import { PageTitle } from './PageTitle'

function RepaircodeShow() {
  return (
    <Show title={<PageTitle />}>
      <SimpleShowLayout>
        <NumberField source='code' />
        <TextField source='name' />
      </SimpleShowLayout>
    </Show>
  )
}

export default RepaircodeShow
