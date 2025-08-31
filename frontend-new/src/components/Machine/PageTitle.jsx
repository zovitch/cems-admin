import { useRecordContext } from 'react-admin';

export const PageTitle = () => {
  const record = useRecordContext();
  return (
    <span>
      Machine No.{' '}
      {record ? `${record.machineNumber} - ${record.designation}` : ''}
    </span>
  );
};
