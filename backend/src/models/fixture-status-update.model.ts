import {Entity, model, property} from '@loopback/repository';

@model()
export class FixtureStatusUpdate extends Entity {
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
  fxr_id: string;

  @property({
    type: 'string',
    required: true,
  })
  fxrStatus_id: string;

  @property({
    type: 'string',
    required: true,
  })
  fxrNewStatus_id: string;

  @property({
    type: 'date',
    default: new Date(),
    required: true,
  })
  timestamp: string;

  constructor(data?: Partial<FixtureStatusUpdate>) {
    super(data);
  }
}

export interface FixtureStatusUpdateRelations {
  // describe navigational properties here
}

export type FixtureStatusUpdateWithRelations = FixtureStatusUpdate &
  FixtureStatusUpdateRelations;
