import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MongoDataSource} from '../datasources';
import {Machine, MachineRelations} from '../models';

export class MachineRepository extends DefaultCrudRepository<
  Machine,
  typeof Machine.prototype.id,
  MachineRelations
> {
  constructor(
    @inject('datasources.mongo') dataSource: MongoDataSource,
  ) {
    super(Machine, dataSource);
  }
}
