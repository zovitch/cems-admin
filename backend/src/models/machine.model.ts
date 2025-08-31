import {Entity, model, property} from '@loopback/repository';

@model()
export class Machine extends Entity {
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
  machineNumber: string;

  @property({
    type: 'string',
  })
  qualityNumber?: string;

  @property({
    type: 'string',
  })
  designation: string;

  @property({
    type: 'string',
  })
  designationCN: string;

  @property({
    type: 'string',
    required: true,
  })
  category_id: string;

  @property({
    type: 'string',
    required: true,
  })
  location_id: string;

  @property({
    type: 'date',
    default: new Date(),
  })
  acquiredDate?: string;

  @property({
    type: 'string',
  })
  model?: string;

  @property({
    type: 'string',
  })
  serialNumber?: string;

  @property({
    type: 'date',
  })
  manufacturingDate?: string;

  @property({
    type: 'string',
  })
  manufacturer_id?: string;

  @property({
    type: 'string',
  })
  investmentNumber?: string;

  @property({
    type: 'string',
  })
  costCenter?: string;

  @property({
    type: 'number',
    default: 0,
    mongodb: {dataType: 'Double'},
  })
  purchasedPrice?: number;

  @property({
    type: 'string',
    default: 'CNY',
  })
  currency?: string;

  @property({
    type: 'string',
  })
  parentMachine_id?: string;

  @property({
    type: 'string',
    jsonSchema: {
      pattern: '^AFA\\d{4}$',
      errorMessage: 'afaNumber must be in the format AFA#### with 4 digits',
    },
  })
  afaNumber?: string;

  @property({
    type: 'string',
    jsonSchema: {
      pattern: '^RFA\\d{4}$',
      errorMessage: 'rfaNumber must be in the format RFA#### with 4 digits',
    },
  })
  rfaNumber?: string;

  @property({
    type: 'date',
  })
  retiredDate?: string;

  @property({
    type: 'string',
    jsonSchema: {
      pattern: '^DFA\\d{4}$',
      errorMessage: 'dfaNumber must be in the format DFA#### with 4 digits',
    },
  })
  dfaNumber?: string;

  @property({
    type: 'string',
  })
  comment?: string;

  @property({
    type: 'boolean',
    default: true,
  })
  machineOnline?: boolean;

  constructor(data?: Partial<Machine>) {
    super(data);
  }
}

export interface MachineRelations {
  // describe navigational properties here
}

export type MachineWithRelations = Machine & MachineRelations;
