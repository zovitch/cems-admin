import { useRecordContext } from 'react-admin';

export const PageTitle = () => {
  const record = useRecordContext();

  return <span>Code {record ? record.code - record.name : ''}</span>;
};
