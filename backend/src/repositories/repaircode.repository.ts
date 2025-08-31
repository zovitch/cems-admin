import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MongoDataSource} from '../datasources';
import {Repaircode, RepaircodeRelations} from '../models';

export class RepaircodeRepository extends DefaultCrudRepository<
  Repaircode,
  typeof Repaircode.prototype.id,
  RepaircodeRelations
> {
  constructor(
    @inject('datasources.mongo') dataSource: MongoDataSource,
  ) {
    super(Repaircode, dataSource);
  }
}
