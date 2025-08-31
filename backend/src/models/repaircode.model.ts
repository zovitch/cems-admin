import {Entity, model, property} from '@loopback/repository';
// import {Fieldi18n} from './fieldi18n.model';

@model()
export class Repaircode extends Entity {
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

  constructor(data?: Partial<Repaircode>) {
    super(data);
  }
}

export interface RepaircodeRelations {
  // describe navigational properties here
}

export type RepaircodeWithRelations = Repaircode & RepaircodeRelations;
