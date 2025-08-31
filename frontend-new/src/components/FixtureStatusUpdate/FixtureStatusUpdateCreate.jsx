/**
 * FixtureStatusUpdateCreate Component
 *
 * This component provides a form to create a new fixture status update.
 * It allows users to select a fixture from the fixtures reference,
 * select current status and new status from fixture-statuses reference,
 * and set a timestamp (defaulted to current date).
 *
 * @component
 * @example
 * return (
 *   <FixtureStatusUpdateCreate />
 * )
 */

import {
  AutocompleteInput,
  Create,
  ReferenceInput,
  SimpleForm,
} from 'react-admin'
import { NullableDateInput } from '../../layout/NullableDateInput'

function FixtureStatusUpdateCreate() {
  return (
    <Create redirect='list'>
      <SimpleForm>
        <ReferenceInput
          source='fxr_id'
          reference='fixtures'
          label='Fixture'
          perPage={100}
        >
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
    </Create>
  )
}

export default FixtureStatusUpdateCreate
