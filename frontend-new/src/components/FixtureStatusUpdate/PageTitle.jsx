import { useRecordContext } from 'react-admin'

export const PageTitle = () => {
  const record = useRecordContext()
  return <span>{record ? `Status Update fro FXR ${record.fxr_id}` : ''}</span>
}
