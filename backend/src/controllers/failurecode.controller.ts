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
import {Failurecode} from '../models';
import {FailurecodeRepository} from '../repositories';
// import {authenticate} from '@loopback/authentication';

// @authenticate('jwt')
export class FailurecodeController {
  constructor(
    @repository(FailurecodeRepository)
    public failurecodeRepository: FailurecodeRepository,
  ) {}

  @post('/failurecodes')
  @response(200, {
    description: 'Failurecode model instance',
    content: {'application/json': {schema: getModelSchemaRef(Failurecode)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Failurecode, {
            title: 'NewFailurecode',
            exclude: ['id'],
          }),
        },
      },
    })
    failurecode: Omit<Failurecode, 'id'>,
  ): Promise<Failurecode> {
    return this.failurecodeRepository.create(failurecode);
  }

  // @authenticate.skip()
  @get('/failurecodes/count')
  @response(200, {
    description: 'Failurecode model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Failurecode) where?: Where<Failurecode>,
  ): Promise<Count> {
    return this.failurecodeRepository.count(where);
  }

  // @authenticate.skip()
  @get('/failurecodes')
  @response(200, {
    description: 'Array of Failurecode model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Failurecode, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Failurecode) filter?: Filter<Failurecode>,
  ): Promise<Failurecode[]> {
    return this.failurecodeRepository.find(filter);
  }

  @patch('/failurecodes')
  @response(200, {
    description: 'Failurecode PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Failurecode, {partial: true}),
        },
      },
    })
    failurecode: Failurecode,
    @param.where(Failurecode) where?: Where<Failurecode>,
  ): Promise<Count> {
    return this.failurecodeRepository.updateAll(failurecode, where);
  }

  // @authenticate.skip()
  @get('/failurecodes/{id}')
  @response(200, {
    description: 'Failurecode model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Failurecode, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(Failurecode, {exclude: 'where'})
    filter?: FilterExcludingWhere<Failurecode>,
  ): Promise<Failurecode> {
    return this.failurecodeRepository.findById(id, filter);
  }

  @patch('/failurecodes/{id}')
  @response(204, {
    description: 'Failurecode PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Failurecode, {partial: true}),
        },
      },
    })
    failurecode: Failurecode,
  ): Promise<void> {
    await this.failurecodeRepository.updateById(id, failurecode);
  }

  @put('/failurecodes/{id}')
  @response(204, {
    description: 'Failurecode PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() failurecode: Failurecode,
  ): Promise<void> {
    await this.failurecodeRepository.replaceById(id, failurecode);
  }

  @del('/failurecodes/{id}')
  @response(204, {
    description: 'Failurecode DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.failurecodeRepository.deleteById(id);
  }
}
