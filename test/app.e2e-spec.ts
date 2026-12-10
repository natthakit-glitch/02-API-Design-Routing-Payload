import { Test, TestingModule } from '@nestjs/testing';
import {
  INestApplication,
  ValidationPipe,
  VersioningType,
} from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.enableVersioning({ type: VersioningType.URI });
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('serves the versioned books route with pagination metadata', () => {
    return request(app.getHttpServer())
      .get('/v1/books?page=1&limit=2')
      .expect(200)
      .expect(({ body }) => {
        expect(body.data).toHaveLength(2);
        expect(body.meta).toEqual({
          page: 1,
          limit: 2,
          total: 10,
          totalPages: 5,
        });
      });
  });

  it('validates book payloads and rejects unknown properties', () => {
    return request(app.getHttpServer())
      .post('/v1/books')
      .send({
        title: 'Test Book',
        author: 'Test Author',
        category: 'testing',
        price: -1,
        year: 2026,
        unexpected: true,
      })
      .expect(400);
  });

  it('creates a book from a valid payload', () => {
    return request(app.getHttpServer())
      .post('/v1/books')
      .send({
        title: 'Test Book',
        author: 'Test Author',
        category: 'testing',
        price: 250,
        year: 2026,
      })
      .expect(201)
      .expect(({ body }) => {
        expect(body).toMatchObject({
          id: 11,
          title: 'Test Book',
          author: 'Test Author',
          category: 'testing',
          price: 250,
          year: 2026,
        });
      });
  });

  it('rejects invalid partial updates', () => {
    return request(app.getHttpServer())
      .patch('/v1/books/1')
      .send({ price: -1 })
      .expect(400);
  });

  afterEach(async () => {
    await app.close();
  });
});
