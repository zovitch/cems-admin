import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MongoDataSource} from '../datasources';
import {Analysiscode, AnalysiscodeRelations} from '../models';

export class AnalysiscodeRepository extends DefaultCrudRepository<
  Analysiscode,
  typeof Analysiscode.prototype.id,
  AnalysiscodeRelations
> {
  constructor(
    @inject('datasources.mongo') dataSource: MongoDataSource,
  ) {
    super(Analysiscode, dataSource);
  }
}
