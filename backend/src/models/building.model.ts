import {Entity, model, property} from '@loopback/repository';

@model()
export class Building extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
  })
  id?: string;

  @property({
    type: 'date',
    default: new Date(),
  })
  applicationDate?: string;

  @property({
    type: 'string',
    required: true,
  })
  applicant_id: string;

  @property({
    type: 'string',
  })
  problemExplanation?: string;

  @property({
    type: 'string',
  })
  requirement?: string;

  @property({
    type: 'string',
  })
  reason?: string;

  @property({
    type: 'date',
  })
  expectedDate?: string;

  @property({
    type: 'string',
  })
  repairEngineer_id?: string;

  @property({
    type: 'string',
  })
  engineeringOpinion?: string;

  @property({
    type: 'string',
  })
  estimatedRepairTime?: string;

  @property({
    type: 'string',
  })
  repairExplanation?: string;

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
  interventionCompleted?: boolean;

  @property({
    type: 'string',
  })
  remark?: string;

  constructor(data?: Partial<Building>) {
    super(data);
  }
}

export interface BuildingRelations {
  // describe navigational properties here
}

export type BuildingWithRelations = Building & BuildingRelations;
