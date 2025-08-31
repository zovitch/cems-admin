import {Entity, model, property} from '@loopback/repository';

@model()
export class Fixture extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
  })
  id?: string;

  @property({
    type: 'number',
    unique: true,
    // required: true,
  })
  fxrNumber?: number;

  @property({
    type: 'number',
    required: false,
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  u8Number?: number;

  @property({
    type: 'date',
    required: true,
  })
  applicationDate: string;

  @property({
    type: 'string',
    required: true,
  })
  applicant_id: string;

  @property({
    type: 'string',
    required: true,
  })
  applicantDepartment: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  applicantApprovedBy_id?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  purpose?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  stECRNnumber?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  fixtureName?: string;

  @property({
    type: 'array',
    itemType: 'string',
  })
  fixtureDrawingNumber?: string[];

  @property.array(Object)
  partDrawingNumber?: {
    partDescription?: string;
    partDrawingNumber?: string;
    unit?: string;
    quantity?: string;
    leadtime?: Date;
    remark?: string;
  }[];

  @property.array(Object)
  comments?: {
    text?: string;
    timestamp?: Date;
    author?: string;
  }[];

  @property({
    type: 'number',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  quantityOfFixture?: number;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  productType?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  investmentNumber?: string;

  @property({
    type: 'date',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  expectedDate?: string | null;

  @property({
    type: 'date',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  purchaseETA?: string | null;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  requirements?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  fixtureValidationNumber?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  supplier_id?: string;

  @property({
    type: 'date',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  estimatedDeliveryDate?: string | null;

  @property({
    type: 'date',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  deliveryDate?: string | null;

  @property({
    type: 'boolean',
    default: 0,
  })
  feasibility?: boolean;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  methodsEngineer_id?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  methodsApproval_id?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  trackingNumber?: string;

  @property({
    type: 'string',
  })
  fixtureStatus_id?: number;

  @property({
    type: 'boolean',
    default: false,
  })
  fxrCompleted?: boolean;

  @property({
    type: 'string',
    jsonSchema: {
      enum: ['High', 'Medium', 'Low', '-'], // Enum for predefined values
    },
  })
  priority: 'High' | 'Medium' | 'Low' | '-'; // TypeScript type enforcement

  @property({
    type: 'boolean',
    default: false,
  })
  isCriticalForProduction?: boolean; // New property to indicate critical status

  @property({
    type: 'number',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  quantityOfFixtureValidation1?: number;

  @property({
    type: 'number',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  quantityOfSampleTestedValidation1?: number;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  fixtureMaterial?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  keySizeCriticalParameters?: string;

  @property({
    type: 'boolean',
    default: false,
  })
  safetyAndHandlingValidated1?: boolean;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  safetyAndHandlingComments1?: string;

  @property({
    type: 'boolean',
    default: false,
  })
  workerTrainingRequired?: boolean;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  workerTrainingDetails?: string;

  @property({
    type: 'boolean',
    default: false,
  })
  workingInstructionRequired?: boolean;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  workingInstructionDetails?: string;

  @property({
    type: 'boolean',
    default: false,
  })
  productOutputSatisfactory1?: boolean;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  productOutputComments1?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  validation1Comments?: string;

  @property({
    type: 'date',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  validation1Date?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  validation1Engineer_id?: string;

  @property({
    type: 'number',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  quantityOfFixtureValidation2?: number;

  @property({
    type: 'number',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  quantityOfSampleTestedValidation2?: number;

  @property({
    type: 'boolean',
    default: false,
  })
  safetyAndHandlingValidated2?: boolean;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  safetyAndHandlingComments2?: string;

  @property({
    type: 'boolean',
    default: false,
  })
  productOutputSatisfactory2?: boolean;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  productOutputComments2?: string;

  @property({
    type: 'boolean',
    default: false,
  })
  productionTrainingFullfilled?: boolean;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  productionTrainingDetails?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  stockInformation?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  stockInformationAndNextAction?: string;

  @property({
    type: 'date',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  productionFeedback2Date?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  validation2ProductionFeedback_id?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  productionFeedback2?: string;

  @property({
    type: 'number',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  quantityOfFixtureValidation3?: number;

  @property({
    type: 'number',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  quantityOfSampleTestedValidation3?: number;

  @property({
    type: 'date',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  productionValidation3Date?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  productionValidation3?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  validation3Production_id?: string;

  @property({
    type: 'string',
    jsonSchema: {
      nullable: true,
      default: null,
    },
  })
  productionValidation3Comments?: string;

  constructor(data?: Partial<Fixture>) {
    super(data);
  }
}

export interface FixtureRelations {
  // describe navigational properties here
}

export type FixtureWithRelations = Fixture & FixtureRelations;
