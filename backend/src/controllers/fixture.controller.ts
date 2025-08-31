import {
  Count,
  CountSchema,
  Filter,
  FilterExcludingWhere,
  repository,
  Where,
} from '@loopback/repository';
import {
  post,
  param,
  get,
  getModelSchemaRef,
  patch,
  put,
  del,
  requestBody,
  response,
} from '@loopback/rest';
import {Fixture} from '../models';
import {FixtureRepository} from '../repositories';

export class FixtureController {
  constructor(
    @repository(FixtureRepository)
    public fixtureRepository: FixtureRepository,
  ) {}

  @post('/fixtures')
  @response(200, {
    description: 'Fixture model instance',
    content: {'application/json': {schema: getModelSchemaRef(Fixture)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Fixture, {
            title: 'NewFixture',
            exclude: ['id'],
          }),
        },
      },
    })
    fixture: Omit<Fixture, 'id'>,
  ): Promise<Fixture> {
    const fxrNumber = await this.fixtureRepository.generateNextFxrNumber();
    fixture.fxrNumber = fxrNumber;
    return this.fixtureRepository.create(fixture);
  }

  @get('/fixtures/count')
  @response(200, {
    description: 'Fixture model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(@param.where(Fixture) where?: Where<Fixture>): Promise<Count> {
    return this.fixtureRepository.count(where);
  }

  @get('/fixtures')
  @response(200, {
    description: 'Array of Fixture model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Fixture, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Fixture) filter?: Filter<Fixture>,
  ): Promise<Fixture[]> {
    return this.fixtureRepository.find(filter);
  }

  @patch('/fixtures')
  @response(200, {
    description: 'Fixture PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Fixture, {partial: true}),
        },
      },
    })
    fixture: Fixture,
    @param.where(Fixture) where?: Where<Fixture>,
  ): Promise<Count> {
    return this.fixtureRepository.updateAll(fixture, where);
  }

  @get('/fixtures/{id}')
  @response(200, {
    description: 'Fixture model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Fixture, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(Fixture, {exclude: 'where'})
    filter?: FilterExcludingWhere<Fixture>,
  ): Promise<Fixture> {
    return this.fixtureRepository.findById(id, filter);
  }

  @patch('/fixtures/{id}')
  @response(204, {
    description: 'Fixture PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Fixture, {partial: true}),
        },
      },
    })
    fixture: Fixture,
  ): Promise<void> {
    await this.fixtureRepository.updateById(id, fixture);
  }

  @put('/fixtures/{id}')
  @response(204, {
    description: 'Fixture PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() fixture: Fixture,
  ): Promise<void> {
    await this.fixtureRepository.replaceById(id, fixture);
  }

  @del('/fixtures/{id}')
  @response(204, {
    description: 'Fixture DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.fixtureRepository.deleteById(id);
  }
}
