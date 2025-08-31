import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MongoDataSource} from '../datasources';
import {R3, R3Relations} from '../models';

export class R3Repository extends DefaultCrudRepository<
  R3,
  typeof R3.prototype.id,
  R3Relations
> {
  constructor(
    @inject('datasources.mongo') dataSource: MongoDataSource,
  ) {
    super(R3, dataSource);
  }
}
