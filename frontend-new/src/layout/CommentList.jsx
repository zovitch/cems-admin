/**
 * CommentList Component
 *
 * A component that displays a list of comments associated with a record.
 * Comments are displayed in reverse chronological order (newest first).
 * Each comment shows the author, timestamp, and content.
 *
 * Features:
 * - Displays comments with author and date information
 * - Supports comment deletion with confirmation dialog
 * - Comments appear in reverse chronological order
 * - Hover effects for improved user experience
 *
 * Props:
 * @param {string} source - The source field name in the record that contains comments
 * @param {object} record - The record object (optional, will use useRecordContext if not provided)
 *
 * The expected structure of a comment object:
 * {
 *   author: string,
 *   timestamp: Date | string,
 *   text: string
 * }
 */

// CommentList.jsx
import { Button, Confirm, useRecordContext, useUpdate } from 'react-admin'
import { Card, Typography, Grid, Box } from '@mui/material'
import DeleteForeverIcon from '@mui/icons-material/DeleteForever'
import PropTypes from 'prop-types'
import { useState } from 'react'

export function CommentList() {
  const record = useRecordContext()
  const [update, { isLoading }] = useUpdate('fixtures')
  const [open, setOpen] = useState(false)
  const [deleteIndex, setDeleteIndex] = useState(null)

  // if there is a record, it should have a comments field
  const comments = record?.comments || []

  const handleDeleteComment = (reversedIndex) => {
    setDeleteIndex(comments.length - 1 - reversedIndex)
    setOpen(true)
  }

  const handleConfirm = () => {
    const updatedComments = comments.filter((_, index) => index !== deleteIndex)

    update('fixtures', {
      id: record.id,
      data: { ...record, comments: updatedComments },
      previousData: record,
    })
    setOpen(false)
  }

  const handleCancel = () => {
    setOpen(false)
  }

  return (
    <div>
      {comments
        .slice(0)
        .reverse()
        .map((comment, index) => (
          <Box key={index} marginBottom={2}>
            <Card
              sx={{
                '&:hover': {
                  backgroundColor: '#f5f5f5', // Change the background color when hovered
                },
              }}
            >
              <Grid container>
                <Grid
                  item
                  xs={2}
                  sx={{
                    backgroundColor: '#f5f5f5',
                    paddingLeft: 2,
                    padding: 1,
                  }}
                >
                  <Typography variant='body2'>{comment.author}</Typography>
                  <Typography variant='caption'>
                    {new Date(comment.timestamp).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: '2-digit',
                      day: '2-digit',
                    })}
                  </Typography>
                </Grid>
                <Grid
                  item
                  sx={{
                    flexGrow: 2,
                    padding: 1,
                  }}
                >
                  <Typography variant='body1'>{comment.text}</Typography>
                </Grid>
                <Grid item>
                  <Button
                    onClick={() => handleDeleteComment(index)}
                    disabled={isLoading}
                    endIcon={<DeleteForeverIcon />}
                    alignIcon='right'
                    sx={{
                      color: 'lightgrey', // Set the text color to red
                      '&:hover': {
                        backgroundColor: '#f5f5f5', // Change the background color when hovered
                        color: '#ff0000', // Set the text color to black
                      },
                    }}
                  />
                  <Confirm
                    isOpen={open}
                    title='Delete comment'
                    content='Are you sure you want to delete this comment?'
                    onConfirm={handleConfirm}
                    onClose={handleCancel}
                  />
                </Grid>
              </Grid>
            </Card>
          </Box>
        ))}
    </div>
  )
}

CommentList.propTypes = {
  source: PropTypes.string.isRequired,
  record: PropTypes.object,
}
