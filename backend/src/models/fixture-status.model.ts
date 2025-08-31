import {Entity, model, property} from '@loopback/repository';

@model()
export class FixtureStatus extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
  })
  id?: string;

  @property({
    type: 'number',
    required: true,
  })
  code: number;

  @property({
    type: 'string',
    required: true,
  })
  name?: string;

  @property({
    type: 'string',
    required: true,
  })
  descriptionCompleted?: string;

  @property({
    type: 'string',
    required: true,
  })
  descriptionActive?: string;

  constructor(data?: Partial<FixtureStatus>) {
    super(data);
  }
}

export interface FixtureStatusRelations {
  // describe navigational properties here
}

export type FixtureStatusWithRelations = FixtureStatus & FixtureStatusRelations;
