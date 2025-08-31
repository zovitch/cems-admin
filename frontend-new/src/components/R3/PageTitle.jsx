import { useRecordContext } from 'react-admin';

export const PageTitle = () => {
  const record = useRecordContext();
  return <span>R3 No. {record ? `${record.r3Number} ` : ''}</span>;
};
