/**
 * A component that generates and displays a tracking number based on provided information.
 * The tracking number is automatically constructed using the format:
 * "{applicantDepartment}/FIXTURE/{stECRNNumber}/{investmentNumber}/{initials}"
 *
 * This component automatically updates the 'trackingNumber' field in its parent form context
 * whenever any of its input properties change.
 *
 * @component
 * @param {Object} props - Component props
 * @param {string} props.applicantDepartment - The department of the applicant
 * @param {string} props.investmentNumber - The investment number identifier
 * @param {string} props.stECRNNumber - The stECRN number identifier
 * @param {string} props.initials - The initials to append to the tracking number
 * @param {string} props.trackingNumber - Defined in propTypes but not used as a parameter
 * @returns {JSX.Element} A TextInput component displaying the generated tracking number
 */

import { TextInput } from 'react-admin'
import { useFormContext } from 'react-hook-form'
import PropTypes from 'prop-types'
import { useEffect } from 'react'

export function TrackingNumber({
  applicantDepartment,
  investmentNumber,
  stECRNNumber,
  initials,
}) {
  const { setValue } = useFormContext()

  const newTrackingNumber = `${applicantDepartment}/FIXTURE/${stECRNNumber}/${investmentNumber}/${initials}`

  useEffect(() => {
    setValue('trackingNumber', newTrackingNumber)
  }, [setValue, newTrackingNumber])

  return <TextInput fullWidth source='trackingNumber' />
}

TrackingNumber.propTypes = {
  applicantDepartment: PropTypes.string,
  investmentNumber: PropTypes.string,
  stECRNNumber: PropTypes.string,
  initials: PropTypes.string,
  trackingNumber: PropTypes.string,
}
