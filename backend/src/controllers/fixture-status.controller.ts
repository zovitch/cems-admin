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
import {FixtureStatus} from '../models';
import {FixtureStatusRepository} from '../repositories';

export class FixtureStatusController {
  constructor(
    @repository(FixtureStatusRepository)
    public fixtureStatusRepository : FixtureStatusRepository,
  ) {}

  @post('/fixture-statuses')
  @response(200, {
    description: 'FixtureStatus model instance',
    content: {'application/json': {schema: getModelSchemaRef(FixtureStatus)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(FixtureStatus, {
            title: 'NewFixtureStatus',
            exclude: ['id'],
          }),
        },
      },
    })
    fixtureStatus: Omit<FixtureStatus, 'id'>,
  ): Promise<FixtureStatus> {
    return this.fixtureStatusRepository.create(fixtureStatus);
  }

  @get('/fixture-statuses/count')
  @response(200, {
    description: 'FixtureStatus model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(FixtureStatus) where?: Where<FixtureStatus>,
  ): Promise<Count> {
    return this.fixtureStatusRepository.count(where);
  }

  @get('/fixture-statuses')
  @response(200, {
    description: 'Array of FixtureStatus model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(FixtureStatus, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(FixtureStatus) filter?: Filter<FixtureStatus>,
  ): Promise<FixtureStatus[]> {
    return this.fixtureStatusRepository.find(filter);
  }

  @patch('/fixture-statuses')
  @response(200, {
    description: 'FixtureStatus PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(FixtureStatus, {partial: true}),
        },
      },
    })
    fixtureStatus: FixtureStatus,
    @param.where(FixtureStatus) where?: Where<FixtureStatus>,
  ): Promise<Count> {
    return this.fixtureStatusRepository.updateAll(fixtureStatus, where);
  }

  @get('/fixture-statuses/{id}')
  @response(200, {
    description: 'FixtureStatus model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(FixtureStatus, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(FixtureStatus, {exclude: 'where'}) filter?: FilterExcludingWhere<FixtureStatus>
  ): Promise<FixtureStatus> {
    return this.fixtureStatusRepository.findById(id, filter);
  }

  @patch('/fixture-statuses/{id}')
  @response(204, {
    description: 'FixtureStatus PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(FixtureStatus, {partial: true}),
        },
      },
    })
    fixtureStatus: FixtureStatus,
  ): Promise<void> {
    await this.fixtureStatusRepository.updateById(id, fixtureStatus);
  }

  @put('/fixture-statuses/{id}')
  @response(204, {
    description: 'FixtureStatus PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() fixtureStatus: FixtureStatus,
  ): Promise<void> {
    await this.fixtureStatusRepository.replaceById(id, fixtureStatus);
  }

  @del('/fixture-statuses/{id}')
  @response(204, {
    description: 'FixtureStatus DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.fixtureStatusRepository.deleteById(id);
  }
}
