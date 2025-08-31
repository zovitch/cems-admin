import {Model, model, property} from '@loopback/repository';

@model()
export class TimestampHours extends Model {
  @property({
    type: 'date',
    default: new Date(),
    required: true,
  })
  timestamp: string;

  @property({
    type: 'number',
    required: true,
  })
  hours: number;

  @property({
    type: 'number',
    required: true,
  })
  pieces: number;

  constructor(data?: Partial<TimestampHours>) {
    super(data);
  }
}

export interface TimestampHoursRelations {
  // describe navigational properties here
}

export type TimestampHoursWithRelations = TimestampHours &
  TimestampHoursRelations;
