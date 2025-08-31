/**
 * Caption component that displays a styled informational text.
 *
 * @component
 * @description Renders a small, grey, italic caption text using Material-UI Typography.
 * The component displays a translated message from the 'myroot.form.noteMultiline' key.
 * The caption is styled to appear smaller than default text and with a negative top margin.
 *
 * @example
 * // Usage in a parent component
 * import { Caption } from '../layout/Caption';
 *
 * function ParentComponent() {
 *   return (
 *     <div>
 *       <SomeOtherComponent />
 *       <Caption />
 *     </div>
 *   );
 * }
 *
 * @returns {JSX.Element} A Typography component with styled caption text
 */

import { Typography } from '@mui/material/'
import { useTranslate } from 'react-admin'

export function Caption() {
  const translate = useTranslate()

  return (
    <Typography
      variant='caption'
      paragraph
      style={{
        color: 'grey',
        fontStyle: 'italic',
        fontSize: '0.6em',
        marginTop: '-25px',
      }}
    >
      {translate('myroot.form.noteMultiline')}
    </Typography>
  )
}
