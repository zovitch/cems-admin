import { useRecordContext } from 'react-admin'

export const PageTitle = () => {
  const record = useRecordContext()
  return (
    <span>
      {record
        ? `Fixture Request ${record.fxrNumber} ${record?.fixtureName}`
        : ''}
    </span>
  )
}
