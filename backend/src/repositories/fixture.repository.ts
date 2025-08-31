import {inject} from '@loopback/core';
import {DefaultCrudRepository} from '@loopback/repository';
import {MongoDataSource} from '../datasources';
import {Fixture, FixtureRelations} from '../models';

export class FixtureRepository extends DefaultCrudRepository<
  Fixture,
  typeof Fixture.prototype.id,
  FixtureRelations
> {
  constructor(@inject('datasources.mongo') dataSource: MongoDataSource) {
    super(Fixture, dataSource);
  }

  async generateNextFxrNumber(): Promise<number> {
    const currentYearLastTwoDigits = new Date()
      .getFullYear()
      .toString()
      .slice(-2);

    const latestFixture = await this.findOne({
      // where: {fxrNumber: {regexp: new RegExp(`^${currentYearLastTwoDigits}`)}},
      // where: {fxrNumber: {like: `${currentYearLastTwoDigits}%`}},
      where: {
        fxrNumber: {
          gte: Number(currentYearLastTwoDigits) * 1000,
          lt: (Number(currentYearLastTwoDigits) + 1) * 1000,
        },
      },

      order: ['fxrNumber DESC'],
    });

    let nextFxrNumber: number;
    if (latestFixture) {
      nextFxrNumber = (latestFixture.fxrNumber ?? 0) + 1;
    } else {
      nextFxrNumber = Number(currentYearLastTwoDigits) * 1000 + 1;
    }

    return nextFxrNumber;
  }
}
