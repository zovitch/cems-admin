import { useRecordContext } from 'react-admin';

export const PageTitle = () => {
  const record = useRecordContext();

  return <span>{record ? record.problemExplanation : ''}</span>;
};
