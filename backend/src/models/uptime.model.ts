import {Entity, model, property} from '@loopback/repository';
import {TimestampHours} from './timestamp-hours.model';

@model()
export class Uptime extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
  })
  id?: string;

  @property({
    type: 'string',
    required: true,
  })
  machine_id: string;

  @property({
    type: 'array',
    itemType: 'object',
    required: true,
  })
  uptime: TimestampHours[];

  constructor(data?: Partial<Uptime>) {
    super(data);
  }
}

export interface UptimeRelations {
  // describe navigational properties here
}

export type UptimeWithRelations = Uptime & UptimeRelations;
