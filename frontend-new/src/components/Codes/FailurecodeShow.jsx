/**
 * @component FailurecodeShow
 * @description Component that displays the details of a failure code in a read-only view.
 * Uses react-admin's Show component to display a failure code's information in a simple layout,
 * showing the numeric code and name fields.
 *
 * @example
 * <FailurecodeShow />
 *
 * @returns {JSX.Element} A Show component displaying failure code details with NumberField and TextField
 */
import { NumberField, Show, SimpleShowLayout, TextField } from 'react-admin'

import { PageTitle } from './PageTitle'

function FailurecodeShow() {
  return (
    <Show title={<PageTitle />}>
      <SimpleShowLayout>
        <NumberField source='code' />
        <TextField source='name' />
      </SimpleShowLayout>
    </Show>
  )
}

export default FailurecodeShow
