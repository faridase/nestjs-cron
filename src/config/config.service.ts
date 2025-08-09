/* eslint-disable @typescript-eslint/no-var-requires */
/* eslint-disable prettier/prettier */
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
/** Entities **/


require('dotenv').config();

class ConfigService {
    constructor(private env: {[k: string]: string | undefined}) {}

    public getValue(key: string, throwOnMissing = true): string {
        const value = this.env[key];
        if(!value && throwOnMissing){
            throw new Error(`config error - missing env.${key}`);
        }

        return value;
    }

    public ensureValues(keys: string[]){
        keys.forEach(k => this.getValue(k, true));
        return this;
    }

    public getPort() {
        return this.getValue('PORT', true);
    }

    public isProduction() {
        const mode = this.getValue('MODE', false);
        return mode != 'DEV';
      }
    
    public getTypeOrmConfig(): TypeOrmModuleOptions {
        return {
          name: 'default',
          type: 'postgres',
          host: this.getValue('POSTGRES_HOST_DEFAULT'),
          port: parseInt(this.getValue('POSTGRES_PORT_DEFAULT')),
          username: this.getValue('POSTGRES_USER_DEFAULT'),
          password: this.getValue('POSTGRES_PASSWORD_DEFAULT'),
          database: this.getValue('POSTGRES_DATABASE_DEFAULT'),
          entities: [], //entities
          autoLoadEntities: true,
          synchronize: false,
          logger: 'file',
          ssl: this.isProduction(),
        };
    }
}

const configService = new ConfigService(process.env)
  .ensureValues([
    'POSTGRES_HOST_DEFAULT',
    'POSTGRES_PORT_DEFAULT',
    'POSTGRES_USER_DEFAULT',
    'POSTGRES_PASSWORD_DEFAULT',
    'POSTGRES_DATABASE_DEFAULT'
  ]);
  
export { configService };

