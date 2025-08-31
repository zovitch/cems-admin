import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MongoDataSource} from '../datasources';
import {FixtureStatus, FixtureStatusRelations} from '../models';

export class FixtureStatusRepository extends DefaultCrudRepository<
  FixtureStatus,
  typeof FixtureStatus.prototype.id,
  FixtureStatusRelations
> {
  constructor(
    @inject('datasources.mongo') dataSource: MongoDataSource,
  ) {
    super(FixtureStatus, dataSource);
  }
}
