/**
 * @file CategoryShow.jsx - Displays the detail view for a category
 * @module components/Category/CategoryShow
 * @description A react-admin Show component that displays category details including code and description,
 * along with related machines in an aside panel.
 *
 * @requires react-admin
 * @requires ./PageTitle
 * @requires ../../layout/RelatedMachines
 */
import {
  Show,
  SimpleShowLayout,
  TextField,
  NumberField,
  WithRecord,
} from 'react-admin'

import { PageTitle } from './PageTitle'
import { RelatedMachines } from '../../layout/RelatedMachines'

function CategoryShow() {
  return (
    <Show
      title={<PageTitle />}
      aside={
        <WithRecord render={() => <RelatedMachines target='category_id' />} />
      }
    >
      <SimpleShowLayout>
        <NumberField source='code' />
        <TextField source={`description`} />
      </SimpleShowLayout>
    </Show>
  )
}

export default CategoryShow
