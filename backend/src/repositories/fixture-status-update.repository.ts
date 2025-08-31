import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MongoDataSource} from '../datasources';
import {FixtureStatusUpdate, FixtureStatusUpdateRelations} from '../models';

export class FixtureStatusUpdateRepository extends DefaultCrudRepository<
  FixtureStatusUpdate,
  typeof FixtureStatusUpdate.prototype.id,
  FixtureStatusUpdateRelations
> {
  constructor(
    @inject('datasources.mongo') dataSource: MongoDataSource,
  ) {
    super(FixtureStatusUpdate, dataSource);
  }
}
