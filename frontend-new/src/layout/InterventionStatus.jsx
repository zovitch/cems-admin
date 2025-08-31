/**
 * Component that visually displays the status of an intervention using icons.
 *
 * @param {Object} record - The intervention record to display status for
 * @param {boolean} record.r3Completed - Indicates if the R3 process is completed
 * @param {(string|Date|null)} record.engineeringRepairDate - The date when engineering repair was scheduled or performed
 * @param {boolean} record.machineStopped - Indicates if the machine is stopped
 *
 * @returns {JSX.Element} - Returns different icons based on intervention status:
 *   - Green CheckCircleIcon when r3Completed is true
 *   - Orange RunningWithErrorsIcon when engineeringRepairDate is present
 *   - Orange PanToolIcon and red DangerousIcon when machineStopped is true
 *   - Red DangerousIcon as the default state
 */
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import RunningWithErrorsIcon from '@mui/icons-material/RunningWithErrors'
import PanToolIcon from '@mui/icons-material/PanTool'
import DangerousIcon from '@mui/icons-material/Dangerous'

export function InterventionStatus(record) {
  const status = record

  return status.r3Completed ? (
    <CheckCircleIcon
      style={{
        fontSize: '1rem',
        color: 'green',
      }}
    />
  ) : status.engineeringRepairDate ? ( //FIXED - Boolean() is redundant
    <RunningWithErrorsIcon
      style={{
        color: 'orange',
        fontSize: '1rem',
      }}
    />
  ) : status.machineStopped ? (
    <>
      <PanToolIcon
        style={{
          color: 'orange',
          fontSize: '1rem',
        }}
      />
      <DangerousIcon
        style={{
          color: 'red',
          fontSize: '1rem',
        }}
      />
    </>
  ) : (
    <DangerousIcon
      style={{
        color: 'red',
        fontSize: '1rem',
      }}
    />
  )
}
