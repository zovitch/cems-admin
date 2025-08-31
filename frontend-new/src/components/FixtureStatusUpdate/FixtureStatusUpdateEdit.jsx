/**
 * @fileoverview Component for editing fixture status updates in the CEMS admin interface
 * @module FixtureStatusUpdateEdit
 *
 * @description
 * The FixtureStatusUpdateEdit component provides a form for modifying existing fixture status
 * update records. It allows selecting the fixture, current status, and new status.
 * The form includes:
 * - A fixture selector with autocomplete functionality showing fixture numbers and names
 * - A current status selector showing status codes and names
 * - A new status selector showing status codes and names
 * - A timestamp field that defaults to the current date/time
 *
 * Note: There's commented out code for a transform function that would
 * automatically set the timestamp to the current date when saving.
 *
 * @requires react-admin
 * @requires ../../layout/NullableDateInput
 */
import {
  AutocompleteInput,
  Edit,
  ReferenceInput,
  SimpleForm,
} from 'react-admin'
import { NullableDateInput } from '../../layout/NullableDateInput'

const FixtureStatusUpdateEdit = () => {
  // const transform = (data) => ({
  //   ...data,
  //   timestamp: new Date(),
  // })

  return (
    <Edit
    // transform={transform}
    >
      <SimpleForm>
        <ReferenceInput source='fxr_id' reference='fixtures' label='Fixture'>
          <AutocompleteInput
            filterToQuery={(searchText) => ({ name: searchText })}
            fullWidth
            optionText={(record) =>
              record.fxrNumber +
              ' ' +
              record.productType +
              ' ' +
              record.fixtureName
            }
          />
        </ReferenceInput>
        <ReferenceInput
          source='fxrStatus_id'
          reference='fixture-statuses'
          label='Status'
        >
          <AutocompleteInput
            optionText={(record) => record.code + ' ' + record.name}
            fullWidth
          />
        </ReferenceInput>
        <ReferenceInput
          source='fxrNewStatus_id'
          reference='fixture-statuses'
          label='Status'
        >
          <AutocompleteInput
            optionText={(record) => record.code + ' ' + record.name}
            fullWidth
          />
        </ReferenceInput>

        <NullableDateInput
          source='timestamp'
          defaultValue={new Date()}
          // sx={{ display: 'none' }}
        />
      </SimpleForm>
    </Edit>
  )
}

export default FixtureStatusUpdateEdit
