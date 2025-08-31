import { useLocaleState, useRecordContext } from 'react-admin';

export const PageTitle = () => {
  const record = useRecordContext();
  const [locale] = useLocaleState();

  return <span>{record ? `${record.name[locale]}` : ''}</span>;
};
