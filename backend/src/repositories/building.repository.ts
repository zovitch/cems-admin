import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MongoDataSource} from '../datasources';
import {Building, BuildingRelations} from '../models';

export class BuildingRepository extends DefaultCrudRepository<
  Building,
  typeof Building.prototype.id,
  BuildingRelations
> {
  constructor(
    @inject('datasources.mongo') dataSource: MongoDataSource,
  ) {
    super(Building, dataSource);
  }
}
