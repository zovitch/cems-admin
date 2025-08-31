/**
 * @fileoverview Component for adding new comments to fixture resources.
 * @module NewCommentInput
 */

/**
 * A component that renders a comment input form for fixture resources.
 * This component provides a text field for entering comments and a button to submit them.
 * When submitted, the comment is added to the fixture's comments array with author and timestamp metadata.
 *
 * @function NewCommentInput
 * @returns {JSX.Element} A fragment containing a text field for comment input and a submit button
 *
 * @example
 * <NewCommentInput />
 *
 * @requires react
 * @requires react-admin
 * @requires @mui/material
 */
// NewCommentInput.jsx
// this is for the fixtures resources
import {
  Button,
  useGetIdentity,
  useRecordContext,
  useTranslate,
  useUpdate,
} from 'react-admin'

import { useState } from 'react'
import TextField from '@mui/material/TextField'

export function NewCommentInput() {
  const translate = useTranslate()
  const { identity } = useGetIdentity()
  const record = useRecordContext()
  const [update, { isLoading }] = useUpdate('fixtures')
  const [text, setText] = useState('')

  const handleAddComment = () => {
    const updatedComments = [
      ...(Array.isArray(record.comments) ? record.comments : []), // Check if record.comments is an array
      {
        text,
        author: identity.fullName,
        timestamp: new Date().toISOString(),
      },
    ]

    update('fixtures', {
      id: record.id,
      data: { ...record, comments: updatedComments },
      previousData: record,
    })
    setText('') // Clear the text input
  }

  return (
    <>
      <TextField
        multiline
        fullWidth
        rows={2} // Set the number of visible lines
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={translate('resources.comments.placeholder')}
      />
      <Button
        label={translate('resources.comments.addComment')}
        variant='contained'
        color='secondary'
        onClick={handleAddComment}
        disabled={isLoading || text.trim() === ''}
        style={{ marginBottom: '30px' }} // Add a margin to the bottom
      ></Button>
    </>
  )
}
