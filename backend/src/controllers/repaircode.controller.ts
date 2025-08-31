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
import {Repaircode} from '../models';
import {RepaircodeRepository} from '../repositories';
// import {authenticate} from '@loopback/authentication';

// @authenticate('jwt')
export class RepaircodeController {
  constructor(
    @repository(RepaircodeRepository)
    public repaircodeRepository: RepaircodeRepository,
  ) {}

  @post('/repaircodes')
  @response(200, {
    description: 'Repaircode model instance',
    content: {'application/json': {schema: getModelSchemaRef(Repaircode)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Repaircode, {
            title: 'NewRepaircode',
            exclude: ['id'],
          }),
        },
      },
    })
    repaircode: Omit<Repaircode, 'id'>,
  ): Promise<Repaircode> {
    return this.repaircodeRepository.create(repaircode);
  }

  // @authenticate.skip()
  @get('/repaircodes/count')
  @response(200, {
    description: 'Repaircode model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Repaircode) where?: Where<Repaircode>,
  ): Promise<Count> {
    return this.repaircodeRepository.count(where);
  }

  // @authenticate.skip()
  @get('/repaircodes')
  @response(200, {
    description: 'Array of Repaircode model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Repaircode, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Repaircode) filter?: Filter<Repaircode>,
  ): Promise<Repaircode[]> {
    return this.repaircodeRepository.find(filter);
  }

  @patch('/repaircodes')
  @response(200, {
    description: 'Repaircode PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Repaircode, {partial: true}),
        },
      },
    })
    repaircode: Repaircode,
    @param.where(Repaircode) where?: Where<Repaircode>,
  ): Promise<Count> {
    return this.repaircodeRepository.updateAll(repaircode, where);
  }

  // @authenticate.skip()
  @get('/repaircodes/{id}')
  @response(200, {
    description: 'Repaircode model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Repaircode, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(Repaircode, {exclude: 'where'})
    filter?: FilterExcludingWhere<Repaircode>,
  ): Promise<Repaircode> {
    return this.repaircodeRepository.findById(id, filter);
  }

  @patch('/repaircodes/{id}')
  @response(204, {
    description: 'Repaircode PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Repaircode, {partial: true}),
        },
      },
    })
    repaircode: Repaircode,
  ): Promise<void> {
    await this.repaircodeRepository.updateById(id, repaircode);
  }

  @put('/repaircodes/{id}')
  @response(204, {
    description: 'Repaircode PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() repaircode: Repaircode,
  ): Promise<void> {
    await this.repaircodeRepository.replaceById(id, repaircode);
  }

  @del('/repaircodes/{id}')
  @response(204, {
    description: 'Repaircode DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.repaircodeRepository.deleteById(id);
  }
}
