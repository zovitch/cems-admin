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
import {Uptime} from '../models';
import {UptimeRepository} from '../repositories';
// import {authenticate} from '@loopback/authentication';

// @authenticate('jwt')
export class UptimeController {
  constructor(
    @repository(UptimeRepository)
    public uptimeRepository: UptimeRepository,
  ) {}

  @post('/uptimes')
  @response(200, {
    description: 'Uptime model instance',
    content: {'application/json': {schema: getModelSchemaRef(Uptime)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Uptime, {
            title: 'NewUptime',
            exclude: ['id'],
          }),
        },
      },
    })
    uptime: Omit<Uptime, 'id'>,
  ): Promise<Uptime> {
    return this.uptimeRepository.create(uptime);
  }

  // @authenticate.skip()
  @get('/uptimes/count')
  @response(200, {
    description: 'Uptime model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(@param.where(Uptime) where?: Where<Uptime>): Promise<Count> {
    return this.uptimeRepository.count(where);
  }

  // @authenticate.skip()
  @get('/uptimes')
  @response(200, {
    description: 'Array of Uptime model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Uptime, {includeRelations: true}),
        },
      },
    },
  })
  async find(@param.filter(Uptime) filter?: Filter<Uptime>): Promise<Uptime[]> {
    return this.uptimeRepository.find(filter);
  }

  @patch('/uptimes')
  @response(200, {
    description: 'Uptime PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Uptime, {partial: true}),
        },
      },
    })
    uptime: Uptime,
    @param.where(Uptime) where?: Where<Uptime>,
  ): Promise<Count> {
    return this.uptimeRepository.updateAll(uptime, where);
  }

  // @authenticate.skip()
  @get('/uptimes/{id}')
  @response(200, {
    description: 'Uptime model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Uptime, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(Uptime, {exclude: 'where'})
    filter?: FilterExcludingWhere<Uptime>,
  ): Promise<Uptime> {
    return this.uptimeRepository.findById(id, filter);
  }

  @patch('/uptimes/{id}')
  @response(204, {
    description: 'Uptime PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Uptime, {partial: true}),
        },
      },
    })
    uptime: Uptime,
  ): Promise<void> {
    await this.uptimeRepository.updateById(id, uptime);
  }

  @put('/uptimes/{id}')
  @response(204, {
    description: 'Uptime PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() uptime: Uptime,
  ): Promise<void> {
    await this.uptimeRepository.replaceById(id, uptime);
  }

  @del('/uptimes/{id}')
  @response(204, {
    description: 'Uptime DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.uptimeRepository.deleteById(id);
  }
}
