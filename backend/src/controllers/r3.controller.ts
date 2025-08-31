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
import {R3} from '../models';
import {R3Repository} from '../repositories';
// import {authenticate} from '@loopback/authentication';

// @authenticate('jwt')
export class R3Controller {
  constructor(
    @repository(R3Repository)
    public r3Repository: R3Repository,
  ) {}

  @post('/r3s')
  @response(200, {
    description: 'R3 model instance',
    content: {'application/json': {schema: getModelSchemaRef(R3)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(R3, {
            title: 'NewR3',
            exclude: ['id'],
          }),
        },
      },
    })
    r3: Omit<R3, 'id'>,
  ): Promise<R3> {
    return this.r3Repository.create(r3);
  }

  // @authenticate.skip()
  @get('/r3s/count')
  @response(200, {
    description: 'R3 model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(@param.where(R3) where?: Where<R3>): Promise<Count> {
    return this.r3Repository.count(where);
  }
  // @authenticate.skip()
  @get('/r3s')
  @response(200, {
    description: 'Array of R3 model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(R3, {includeRelations: true}),
        },
      },
    },
  })
  async find(@param.filter(R3) filter?: Filter<R3>): Promise<R3[]> {
    return this.r3Repository.find(filter);
  }

  @patch('/r3s')
  @response(200, {
    description: 'R3 PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(R3, {partial: true}),
        },
      },
    })
    r3: R3,
    @param.where(R3) where?: Where<R3>,
  ): Promise<Count> {
    return this.r3Repository.updateAll(r3, where);
  }

  // @authenticate.skip()
  @get('/r3s/{id}')
  @response(200, {
    description: 'R3 model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(R3, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(R3, {exclude: 'where'}) filter?: FilterExcludingWhere<R3>,
  ): Promise<R3> {
    return this.r3Repository.findById(id, filter);
  }

  @patch('/r3s/{id}')
  @response(204, {
    description: 'R3 PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(R3, {partial: true}),
        },
      },
    })
    r3: R3,
  ): Promise<void> {
    await this.r3Repository.updateById(id, r3);
  }

  @put('/r3s/{id}')
  @response(204, {
    description: 'R3 PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() r3: R3,
  ): Promise<void> {
    await this.r3Repository.replaceById(id, r3);
  }

  @del('/r3s/{id}')
  @response(204, {
    description: 'R3 DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.r3Repository.deleteById(id);
  }
}
