import {Entity, model, property} from '@loopback/repository';
// import {Fieldi18n} from './fieldi18n.model';

@model()
export class Failurecode extends Entity {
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
  })
  name: string;

  constructor(data?: Partial<Failurecode>) {
    super(data);
  }
}

export interface FailurecodeRelations {
  // describe navigational properties here
}

export type FailurecodeWithRelations = Failurecode & FailurecodeRelations;
