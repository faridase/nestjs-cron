/* eslint-disable prettier/prettier */
import { DataSource, DataSourceOptions } from 'typeorm';
import { configService } from './config.service';
/** Entities **/
/** Migrations **/

const config = {
    name: 'default',
    type: 'postgres',
    host: configService.getValue('POSTGRES_HOST_DEFAULT'),
    port: parseInt(configService.getValue('POSTGRES_PORT_DEFAULT')),
    username: configService.getValue('POSTGRES_USER_DEFAULT'),
    password: configService.getValue('POSTGRES_PASSWORD_DEFAULT'),
    database: configService.getValue('POSTGRES_DATABASE_DEFAULT'),
    entities: [], // entities names
    migrations: [], // table migration file names
    autoLoadEntities: true,
    synchronize: false,
    migrationsRun: true
};

export default new DataSource(config as DataSourceOptions);
