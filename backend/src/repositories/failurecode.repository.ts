import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MongoDataSource} from '../datasources';
import {Failurecode, FailurecodeRelations} from '../models';

export class FailurecodeRepository extends DefaultCrudRepository<
  Failurecode,
  typeof Failurecode.prototype.id,
  FailurecodeRelations
> {
  constructor(
    @inject('datasources.mongo') dataSource: MongoDataSource,
  ) {
    super(Failurecode, dataSource);
  }
}
