import {Entity, model, property} from '@loopback/repository';

@model()
export class Manufacturer extends Entity {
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
  name: string;

  @property({
    type: 'string',
  })
  nameCN?: string;

  constructor(data?: Partial<Manufacturer>) {
    super(data);
  }
}

export interface ManufacturerRelations {
  // describe navigational properties here
}

export type ManufacturerWithRelations = Manufacturer & ManufacturerRelations;
