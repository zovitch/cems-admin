/**
 * A custom DateInput component that allows for null date values.
 * This component wraps React Admin's DateInput component and provides
 * special handling for date values. When a date is selected, it adds
 * a time component (T00:00:00). When no date is provided, it returns null.
 *
 * @component
 * @param {Object} props - Props passed to the underlying DateInput component
 * @param {string} props.source - The name of the field in the data object
 * @returns {JSX.Element} A DateInput with nullable date handling
 */
import { DateInput } from 'react-admin'
import PropTypes from 'prop-types'

export function NullableDateInput(props) {
  const transform = (value) => {
    return value ? `${value}T00:00:00` : null
  }

  return <DateInput {...props} parse={transform} />
}

NullableDateInput.propTypes = {
  source: PropTypes.string,
}
