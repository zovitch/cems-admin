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
import {Analysiscode} from '../models';
import {AnalysiscodeRepository} from '../repositories';
// import {authenticate} from '@loopback/authentication';

// @authenticate('jwt')
export class AnalysiscodeController {
  constructor(
    @repository(AnalysiscodeRepository)
    public analysiscodeRepository: AnalysiscodeRepository,
  ) {}

  @post('/analysiscodes')
  @response(200, {
    description: 'Analysiscode model instance',
    content: {'application/json': {schema: getModelSchemaRef(Analysiscode)}},
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Analysiscode, {
            title: 'NewAnalysiscode',
            exclude: ['id'],
          }),
        },
      },
    })
    analysiscode: Omit<Analysiscode, 'id'>,
  ): Promise<Analysiscode> {
    return this.analysiscodeRepository.create(analysiscode);
  }

  // @authenticate.skip()
  @get('/analysiscodes/count')
  @response(200, {
    description: 'Analysiscode model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @param.where(Analysiscode) where?: Where<Analysiscode>,
  ): Promise<Count> {
    return this.analysiscodeRepository.count(where);
  }

  // @authenticate.skip()
  @get('/analysiscodes')
  @response(200, {
    description: 'Array of Analysiscode model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: getModelSchemaRef(Analysiscode, {includeRelations: true}),
        },
      },
    },
  })
  async find(
    @param.filter(Analysiscode) filter?: Filter<Analysiscode>,
  ): Promise<Analysiscode[]> {
    return this.analysiscodeRepository.find(filter);
  }

  @patch('/analysiscodes')
  @response(200, {
    description: 'Analysiscode PATCH success count',
    content: {'application/json': {schema: CountSchema}},
  })
  async updateAll(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Analysiscode, {partial: true}),
        },
      },
    })
    analysiscode: Analysiscode,
    @param.where(Analysiscode) where?: Where<Analysiscode>,
  ): Promise<Count> {
    return this.analysiscodeRepository.updateAll(analysiscode, where);
  }

  // @authenticate.skip()
  @get('/analysiscodes/{id}')
  @response(200, {
    description: 'Analysiscode model instance',
    content: {
      'application/json': {
        schema: getModelSchemaRef(Analysiscode, {includeRelations: true}),
      },
    },
  })
  async findById(
    @param.path.string('id') id: string,
    @param.filter(Analysiscode, {exclude: 'where'})
    filter?: FilterExcludingWhere<Analysiscode>,
  ): Promise<Analysiscode> {
    return this.analysiscodeRepository.findById(id, filter);
  }

  @patch('/analysiscodes/{id}')
  @response(204, {
    description: 'Analysiscode PATCH success',
  })
  async updateById(
    @param.path.string('id') id: string,
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Analysiscode, {partial: true}),
        },
      },
    })
    analysiscode: Analysiscode,
  ): Promise<void> {
    await this.analysiscodeRepository.updateById(id, analysiscode);
  }

  @put('/analysiscodes/{id}')
  @response(204, {
    description: 'Analysiscode PUT success',
  })
  async replaceById(
    @param.path.string('id') id: string,
    @requestBody() analysiscode: Analysiscode,
  ): Promise<void> {
    await this.analysiscodeRepository.replaceById(id, analysiscode);
  }

  @del('/analysiscodes/{id}')
  @response(204, {
    description: 'Analysiscode DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    await this.analysiscodeRepository.deleteById(id);
  }
}
