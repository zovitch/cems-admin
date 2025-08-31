/**
 * @component LeftAlignedTimeline
 * @description A timeline component that displays the status progression of a fixture.
 * It shows completed statuses with check marks, the current active status, and future statuses.
 * Users with appropriate permissions can change the fixture status and modify timestamps of status updates.
 *
 * @param {Object} props
 * @param {Function} props.onStatusChange - Callback function invoked when a status is changed. Receives the new status ID as an argument.
 * @param {Array|Object} props.fxrStatusUpdate - Array or object containing fixture status update information.
 *        Each update should include properties like id, fxrStatus_id, timestamp, etc.
 *
 * @requires react
 * @requires @mui/lab
 * @requires @mui/material
 * @requires react-admin
 *
 * @example
 * <LeftAlignedTimeline
 *   onStatusChange={(newStatusId) => handleStatusChange(newStatusId)}
 *   fxrStatusUpdate={fixtureStatusUpdates}
 * />
 *
 * @returns {JSX.Element} A timeline component showing the progression of fixture statuses
 */
import { useState } from 'react'
import Timeline from '@mui/lab/Timeline'
import TimelineItem from '@mui/lab/TimelineItem'
import TimelineSeparator from '@mui/lab/TimelineSeparator'
import TimelineConnector from '@mui/lab/TimelineConnector'

import TimelineOppositeContent, {
  timelineOppositeContentClasses,
} from '@mui/lab/TimelineOppositeContent'
import {
  Tooltip,
  Box,
  Dialog,
  DialogContent,
  DialogActions,
  TextField,
  Button,
} from '@mui/material/'
import Chip from '@mui/material/Chip'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked'
import PublishedWithChangesIcon from '@mui/icons-material/PublishedWithChanges'
import {
  Loading,
  useGetList,
  useRecordContext,
  Confirm,
  useUpdate,
  usePermissions,
} from 'react-admin'

import PropTypes from 'prop-types'

export function LeftAlignedTimeline({ onStatusChange, fxrStatusUpdate }) {
  const record = useRecordContext()
  const [open, setOpen] = useState(false)
  const [openDialog, setOpenDialog] = useState(false)
  const [currentFixtureStatusUpdateId, setCurrentFixtureStatusUpdateId] =
    useState(null)
  const [statusId, setStatusId] = useState(null)
  const [newTimestamp, setNewTimestamp] = useState('')
  const [update, { isLoading }] = useUpdate('fixture-status-updates')
  const { permissions, isLoading: isLoadingPermissions } = usePermissions()

  //statusData are all the statuses possible, not linked with the current fixture request
  const {
    data: statusData,
    isLoading: isLoadingStatusData,
    error: isErrorStatusData,
  } = useGetList('fixture-statuses', {
    sort: { code: 'DESC' }, // sort by code in descending order, so [0] is the latest status
  })

  if (isLoadingStatusData) {
    return (
      <div
        style={{
          width: '300px',
          height: '500px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <p>Loading Fixture Status</p>
        <Loading />
      </div>
    )
  }
  if (isErrorStatusData) {
    return <p>ERROR</p>
  }

  const timelineData = statusData
    .map((status) => {
      if (!record)
        return {
          date: null,
          fixtureStatusUpdateId: null,
          statusCode: status.code,
          statusName: status.name,
          descriptionCompleted: status.descriptionCompleted,
          descriptionActive: status.descriptionActive,
          active: false,
        }

      const update = fxrStatusUpdate.find((u) => u.fxrStatus_id === status.id)
      const date = update ? update.timestamp : null
      const fixtureStatusUpdateId = update ? update.id : null
      const lastId = statusData[statusData.length - 1].id

      // if fxrStatusUpdate[0].fxrStatus_id exists, if fxrStatusUpdate[0].fxrNewStatus_id exists, if lastId exists
      // and if they are all identical, then we have reached the last status and we need to set as inactive to show the check mark
      // fxrStatusUpdate[0].fxrNewStatus_id will be same as lastId if the last status is the same as the current status

      if (
        record.fixtureStatus_id === lastId &&
        fxrStatusUpdate[0].fxrStatus_id === lastId
      ) {
        return {
          date: date,
          fixtureStatusUpdateId: fixtureStatusUpdateId,
          statusCode: status.code,
          statusName: status.name,
          descriptionCompleted: status.descriptionCompleted,
          descriptionActive: status.descriptionActive,
          active: false,
        }
      }

      return {
        date: date,
        fixtureStatusUpdateId: fixtureStatusUpdateId,
        statusCode: status.code,
        statusName: status.name,
        descriptionCompleted: status.descriptionCompleted,
        descriptionActive: status.descriptionActive,
        active: record.fixtureStatus_id === status.id,
      }
    })
    .filter(Boolean)

  // for now this is a simple redirect to change the date.
  // in the future we can try a dialog box
  const handleOnDateClick = (event, item) => {
    event.stopPropagation()

    if (item.date && item.fixtureStatusUpdateId) {
      setCurrentFixtureStatusUpdateId(item.fixtureStatusUpdateId)
      setNewTimestamp(item.date)
      setOpenDialog(true)
    }
  }

  const handleCloseDialog = () => {
    setOpenDialog(false)
  }

  const handleTimestampChange = (event) => {
    setNewTimestamp(event.target.value)
  }

  const handleSaveNewTimestamp = () => {
    // update the timestamp in the database
    update('fixture-status-updates', {
      id: currentFixtureStatusUpdateId,
      data: { timestamp: new Date(newTimestamp) },
      previousData: fxrStatusUpdate[0],
    })

    setOpenDialog(false)
  }

  const handleClick = (event) => {
    event.stopPropagation()

    const currentStatus = timelineData.find((i) => i.active)
    const currentStatusIndex = statusData.findIndex(
      (s) => s.code === currentStatus.statusCode,
    )

    let nextStatus
    if (
      currentStatusIndex !== -1 &&
      currentStatusIndex < statusData.length - 1
    ) {
      // If the current status is found and it's not the last one, get the next status
      nextStatus = statusData[currentStatusIndex + 1]
    } else if (currentStatusIndex === statusData.length - 1) {
      // If the current status is the last one, make the status not active anymore
      nextStatus = statusData.find((s) => s.code === currentStatus.statusCode)
    }

    const nextStatusId = nextStatus && nextStatus.id

    setStatusId(nextStatusId)
    setOpen(true)
  }

  return isLoadingPermissions ? (
    <Loading />
  ) : (
    <>
      <Timeline
        sx={{
          [`& .${timelineOppositeContentClasses.root}`]: {
            flex: 0.2,
          },
        }}
      >
        {timelineData
          .sort((a, b) => a.statusCode - b.statusCode)
          .map((item, index) => {
            const statusItem = statusData.find(
              (s) => s.code === item.statusCode,
            )

            const activeItem = timelineData.find((i) => i.active)
            const activeStatusCode = activeItem ? activeItem.statusCode : null

            const isActive = item.active

            const isBefore =
              activeStatusCode !== null
                ? statusItem.code < activeStatusCode
                : false
            const isAfter =
              activeStatusCode !== null
                ? statusItem.code > activeStatusCode
                : false

            {
              /* const isBefore =
              statusItem.code < timelineData.find((i) => i.active).statusCode
            const isAfter =
              statusItem.code > timelineData.find((i) => i.active).statusCode */
            }

            return (
              <TimelineItem key={index}>
                <TimelineOppositeContent
                  color='textSecondary'
                  sx={{ minInlineSize: 120 }}
                  {...(permissions && permissions.isMethods
                    ? {
                        onClick: (event) =>
                          handleOnDateClick(event, item, timelineData),
                      }
                    : {})}
                >
                  {item.date && !isNaN(Date.parse(item.date))
                    ? new Date(item.date).toLocaleDateString('zh-CN')
                    : ''}
                </TimelineOppositeContent>
                <Box
                  sx={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                  }}
                >
                  <TimelineSeparator>
                    <Tooltip
                      title={
                        isActive && permissions && permissions.isMethods
                          ? statusItem.descriptionActive
                          : isBefore
                          ? statusItem.descriptionComplete
                          : ''
                      }
                    >
                      <Chip
                        icon={
                          isActive ? (
                            <PublishedWithChangesIcon />
                          ) : isAfter ? (
                            <RadioButtonUncheckedIcon />
                          ) : (
                            <CheckCircleIcon />
                          )
                        }
                        label={statusItem.name}
                        color={
                          isActive ? 'primary' : isAfter ? 'default' : 'primary'
                        }
                        variant={isActive || isAfter ? 'outlined' : 'default'}
                        sx={{ display: 'flex', justifyContent: 'center' }}
                        {...(permissions && permissions.isMethods && isActive
                          ? {
                              onClick: (event) => handleClick(event),
                            }
                          : {})}
                      />
                    </Tooltip>
                    {index !== timelineData.length - 1 && <TimelineConnector />}
                  </TimelineSeparator>
                </Box>

                {/* <TimelineContent
              sx={{
                minInlineSize: 200,
              }}
            >
              {isActive
                ? statusItem.description
                : isBefore
                ? statusItem.descriptionCompleted
                : ''}
            </TimelineContent> */}
              </TimelineItem>
            )
          })}
      </Timeline>
      <Confirm
        isOpen={open}
        title='Confirm Status Change'
        content='Are you sure you want to change the status?'
        onConfirm={() => {
          setOpen(false)
          onStatusChange(statusId)
        }}
        onClose={() => setOpen(false)}
      />

      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogContent>
          <TextField
            autoFocus
            margin='dense'
            id='name'
            label='Timestamp'
            type='datetime-local'
            defaultValue={
              newTimestamp
                ? new Date(
                    new Date(newTimestamp).getTime() -
                      new Date(newTimestamp).getTimezoneOffset() * 60000,
                  )
                    .toISOString()
                    .slice(0, -8)
                : ''
            }
            fullWidth
            onChange={handleTimestampChange}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleCloseDialog}
            color='primary'
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveNewTimestamp}
            color='primary'
            disabled={isLoading}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  )
}

LeftAlignedTimeline.propTypes = {
  onStatusChange: PropTypes.func.isRequired,
  fxrStatusUpdate: PropTypes.oneOfType([PropTypes.array, PropTypes.object]),
}
