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
import {Manufacturer} from '../models';
import {ManufacturerRepository} from '../repositories';
// import {authenticate} from '@loopback/authentication';

// @authenticate('jwt')
export class ManufacturerController {
  constructor(
    @repository(ManufacturerRepository)
    public manufacturerRepository: ManufacturerRepository,
  ) {}

  @post('/manufacturers')
  @response(200, {
    description: 'Manufacturer model instance',
    content: {'application/json': {schema: getModelSchemaRef(Manufacturer)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Manufacturer, {
            title: 'NewManufacturer',
            exclude: ['id'],
          }),
        },
      },
    })
    manufacturer: Omit<Manufacturer, 'id'>,
  ): Promise<Manufacturer> {
    return this.manufacturerRepository.create(manufacturer);
  }

  // @authenticate.skip()
  @get('/manufacturers/count')
  @response(200, {
    description: 'Manufacturer model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Manufacturer) where?: Where<Manufacturer>,
  ): Promise<Count> {
    return this.manufacturerRepository.count(where);
  }

  // @authenticate.skip()
  @get('/manufacturers')
  @response(200, {
    description: 'Array of Manufacturer model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Manufacturer, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Manufacturer) filter?: Filter<Manufacturer>,
  ): Promise<Manufacturer[]> {
    return this.manufacturerRepository.find(filter);
  }

  @patch('/manufacturers')
  @response(200, {
    description: 'Manufacturer PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Manufacturer, {partial: true}),
        },
      },
    })
    manufacturer: Manufacturer,
    @param.where(Manufacturer) where?: Where<Manufacturer>,
  ): Promise<Count> {
    return this.manufacturerRepository.updateAll(manufacturer, where);
  }

  // @authenticate.skip()
  @get('/manufacturers/{id}')
  @response(200, {
    description: 'Manufacturer model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Manufacturer, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(Manufacturer, {exclude: 'where'})
    filter?: FilterExcludingWhere<Manufacturer>,
  ): Promise<Manufacturer> {
    return this.manufacturerRepository.findById(id, filter);
  }

  @patch('/manufacturers/{id}')
  @response(204, {
    description: 'Manufacturer PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Manufacturer, {partial: true}),
        },
      },
    })
    manufacturer: Manufacturer,
  ): Promise<void> {
    await this.manufacturerRepository.updateById(id, manufacturer);
  }

  @put('/manufacturers/{id}')
  @response(204, {
    description: 'Manufacturer PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() manufacturer: Manufacturer,
  ): Promise<void> {
    await this.manufacturerRepository.replaceById(id, manufacturer);
  }

  @del('/manufacturers/{id}')
  @response(204, {
    description: 'Manufacturer DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.manufacturerRepository.deleteById(id);
  }
}
