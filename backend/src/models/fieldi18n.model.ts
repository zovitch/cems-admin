import {Model, model, property} from '@loopback/repository';

@model()
export class Fieldi18n extends Model {
  @property({
    type: 'string',
  })
  en?: string;

  @property({
    type: 'string',
  })
  fr?: string;

  @property({
    type: 'string',
  })
  cn?: string;

  constructor(data?: Partial<Fieldi18n>) {
    super(data);
  }
}

export interface Fieldi18nRelations {
  // describe navigational properties here
}

export type Fieldi18nWithRelations = Fieldi18n & Fieldi18nRelations;
