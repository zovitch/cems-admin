import {Entity, model, property} from '@loopback/repository';
// import {Fieldi18n} from './fieldi18n.model';

@model()
export class R3 extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
  })
  id?: string;

  @property({
    type: 'number',
    index: {
      unique: true,
    },
  })
  r3Number: number;

  @property({
    type: 'string',
    required: true,
  })
  machine_id: string;

  @property({
    type: 'date',
    default: new Date(),
  })
  r3Date?: string;

  @property({
    type: 'string',
  })
  applicant_id?: string;

  @property({
    type: 'string',
  })
  failureCode_id?: string;

  @property({
    type: 'string',
  })
  failureExplanation?: string;

  @property({
    type: 'boolean',
    default: false,
  })
  machineStopped?: boolean;

  @property({
    type: 'string',
  })
  repairEngineer_id?: string;

  @property({
    type: 'string',
  })
  estimatedRepairTime?: string;

  @property({
    type: 'string',
  })
  repairCode_id?: string;

  @property({
    type: 'string',
  })
  repairExplanation?: string;

  @property({
    type: 'boolean',
    default: false,
  })
  maintenanceOilWaste?: boolean;

  @property({
    type: 'boolean',
    default: false,
  })
  maintenancePlasticAndMetalWaste?: boolean;

  @property({
    type: 'boolean',
    default: false,
  })
  maintenanceSpareParts?: boolean;

  @property({
    type: 'string',
  })
  analysisCode_id?: string;

  @property({
    type: 'string',
  })
  analysisExplanation?: string;

  @property({
    type: 'date',
  })
  engineeringRepairDate?: string;

  @property({
    type: 'date',
  })
  applicantValidationDate?: string;

  @property({
    type: 'boolean',
    default: false,
  })
  engCompleted?: boolean;

  @property({
    type: 'boolean',
    default: false,
  })
  r3Completed?: boolean;

  @property({
    type: 'string',
  })
  remark?: string;

  constructor(data?: Partial<R3>) {
    super(data);
  }
}

export interface R3Relations {
  // describe navigational properties here
}

export type R3WithRelations = R3 & R3Relations;
