/**
 * @file AnalysiscodeEdit.jsx - Edit form for analysis codes
 * @module components/Codes/AnalysiscodeEdit
 *
 * @description
 * This component renders a form to edit analysis code entities using react-admin's Edit component.
 * It includes inputs for the code (number) and name (text) fields.
 *
 * @requires react-admin
 * @requires ../../layout/EditToolbar
 * @requires ./PageTitle
 *
 * @returns {React.Component} Edit form for analysis codes
 *
 * @example
 * // Usage in a react-admin Resource
 * <Resource name="analysis-codes" edit={AnalysiscodeEdit} />
 */
import { Edit, NumberInput, required, SimpleForm, TextInput } from 'react-admin'

import { PageTitle } from './PageTitle'
import { EditToolbar } from '../../layout/EditToolbar'

function AnalysiscodeEdit() {
  return (
    <Edit title={<PageTitle />}>
      <SimpleForm toolbar={<EditToolbar />}>
        <NumberInput source='code' validate={required()} />
        <TextInput source='name' />
      </SimpleForm>
    </Edit>
  )
}

export default AnalysiscodeEdit
