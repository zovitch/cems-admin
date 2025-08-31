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
import {FixtureStatusUpdate} from '../models';
import {FixtureStatusUpdateRepository} from '../repositories';

export class FixtureStatusUpdateController {
  constructor(
    @repository(FixtureStatusUpdateRepository)
    public fixtureStatusUpdateRepository : FixtureStatusUpdateRepository,
  ) {}

  @post('/fixture-status-updates')
  @response(200, {
    description: 'FixtureStatusUpdate model instance',
    content: {'application/json': {schema: getModelSchemaRef(FixtureStatusUpdate)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(FixtureStatusUpdate, {
            title: 'NewFixtureStatusUpdate',
            exclude: ['id'],
          }),
        },
      },
    })
    fixtureStatusUpdate: Omit<FixtureStatusUpdate, 'id'>,
  ): Promise<FixtureStatusUpdate> {
    return this.fixtureStatusUpdateRepository.create(fixtureStatusUpdate);
  }

  @get('/fixture-status-updates/count')
  @response(200, {
    description: 'FixtureStatusUpdate model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(FixtureStatusUpdate) where?: Where<FixtureStatusUpdate>,
  ): Promise<Count> {
    return this.fixtureStatusUpdateRepository.count(where);
  }

  @get('/fixture-status-updates')
  @response(200, {
    description: 'Array of FixtureStatusUpdate model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(FixtureStatusUpdate, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(FixtureStatusUpdate) filter?: Filter<FixtureStatusUpdate>,
  ): Promise<FixtureStatusUpdate[]> {
    return this.fixtureStatusUpdateRepository.find(filter);
  }

  @patch('/fixture-status-updates')
  @response(200, {
    description: 'FixtureStatusUpdate PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(FixtureStatusUpdate, {partial: true}),
        },
      },
    })
    fixtureStatusUpdate: FixtureStatusUpdate,
    @param.where(FixtureStatusUpdate) where?: Where<FixtureStatusUpdate>,
  ): Promise<Count> {
    return this.fixtureStatusUpdateRepository.updateAll(fixtureStatusUpdate, where);
  }

  @get('/fixture-status-updates/{id}')
  @response(200, {
    description: 'FixtureStatusUpdate model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(FixtureStatusUpdate, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(FixtureStatusUpdate, {exclude: 'where'}) filter?: FilterExcludingWhere<FixtureStatusUpdate>
  ): Promise<FixtureStatusUpdate> {
    return this.fixtureStatusUpdateRepository.findById(id, filter);
  }

  @patch('/fixture-status-updates/{id}')
  @response(204, {
    description: 'FixtureStatusUpdate PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(FixtureStatusUpdate, {partial: true}),
        },
      },
    })
    fixtureStatusUpdate: FixtureStatusUpdate,
  ): Promise<void> {
    await this.fixtureStatusUpdateRepository.updateById(id, fixtureStatusUpdate);
  }

  @put('/fixture-status-updates/{id}')
  @response(204, {
    description: 'FixtureStatusUpdate PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() fixtureStatusUpdate: FixtureStatusUpdate,
  ): Promise<void> {
    await this.fixtureStatusUpdateRepository.replaceById(id, fixtureStatusUpdate);
  }

  @del('/fixture-status-updates/{id}')
  @response(204, {
    description: 'FixtureStatusUpdate DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.fixtureStatusUpdateRepository.deleteById(id);
  }
}
