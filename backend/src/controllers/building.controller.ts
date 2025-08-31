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
import {Building} from '../models';
import {BuildingRepository} from '../repositories';
// import {authenticate} from '@loopback/authentication';

// @authenticate('jwt')
export class BuildingController {
  constructor(
    @repository(BuildingRepository)
    public buildingRepository: BuildingRepository,
  ) {}

  @post('/buildings')
  @response(200, {
    description: 'Building model instance',
    content: {'application/json': {schema: getModelSchemaRef(Building)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Building, {
            title: 'NewBuilding',
            exclude: ['id'],
          }),
        },
      },
    })
    building: Omit<Building, 'id'>,
  ): Promise<Building> {
    return this.buildingRepository.create(building);
  }

  // @authenticate.skip()
  @get('/buildings/count')
  @response(200, {
    description: 'Building model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(@param.where(Building) where?: Where<Building>): Promise<Count> {
    return this.buildingRepository.count(where);
  }

  // @authenticate.skip()
  @get('/buildings')
  @response(200, {
    description: 'Array of Building model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Building, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Building) filter?: Filter<Building>,
  ): Promise<Building[]> {
    return this.buildingRepository.find(filter);
  }

  @patch('/buildings')
  @response(200, {
    description: 'Building PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Building, {partial: true}),
        },
      },
    })
    building: Building,
    @param.where(Building) where?: Where<Building>,
  ): Promise<Count> {
    return this.buildingRepository.updateAll(building, where);
  }

  // @authenticate.skip()
  @get('/buildings/{id}')
  @response(200, {
    description: 'Building model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Building, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(Building, {exclude: 'where'})
    filter?: FilterExcludingWhere<Building>,
  ): Promise<Building> {
    return this.buildingRepository.findById(id, filter);
  }

  @patch('/buildings/{id}')
  @response(204, {
    description: 'Building PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Building, {partial: true}),
        },
      },
    })
    building: Building,
  ): Promise<void> {
    await this.buildingRepository.updateById(id, building);
  }

  @put('/buildings/{id}')
  @response(204, {
    description: 'Building PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() building: Building,
  ): Promise<void> {
    await this.buildingRepository.replaceById(id, building);
  }

  @del('/buildings/{id}')
  @response(204, {
    description: 'Building DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.buildingRepository.deleteById(id);
  }
}
