import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MongoDataSource} from '../datasources';
import {Uptime, UptimeRelations} from '../models';

export class UptimeRepository extends DefaultCrudRepository<
  Uptime,
  typeof Uptime.prototype.id,
  UptimeRelations
> {
  constructor(
    @inject('datasources.mongo') dataSource: MongoDataSource,
  ) {
    super(Uptime, dataSource);
  }
}
