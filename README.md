## Description
Nestjs with cronjob update expired token status
DB PostgreSQL
[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Installation

```bash
$ npm install
```

## Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Test

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Migration

- Create migration file = ``npm run typeorm migration:create ./src/migrations/Table``
- Test migration run = ``typeorm migration:run --fake``
- Test migration rollbacks = ``typeorm migration:revert --fake``

Run migration 
```npm run migration:run```
or 
```npm run typeorm migration:run -- -d ./src/config/typeorm.ts```


## Documentation

This project is documented using Swagger. Please head to your URL with port 3000/api. For example: ``http://localhost:3000/api``

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## License

Nest is [MIT licensed](LICENSE).
