/**
 * Category creation form component.
 *
 * @module components/Category/CategoryCreate
 * @description Provides a form interface for creating new category entries with code and description fields.
 * The code field is required numeric input, while description is an optional text input.
 * After successful creation, redirects to the category list view.
 *
 * @example
 * // In a resource definition:
 * <Resource name="categories" create={CategoryCreate} />
 */
import {
  Create,
  SimpleForm,
  NumberInput,
  TextInput,
  required,
} from 'react-admin'

const CategoryCreate = () => (
  <Create redirect='list'>
    <SimpleForm>
      <NumberInput source='code' validate={required()} />
      <TextInput source='description' />
    </SimpleForm>
  </Create>
)

export default CategoryCreate
