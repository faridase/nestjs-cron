/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { configService } from './config/config.service';
import { CounterModule } from './counter/counter.module';
import { CronjobsModule } from './cronjobs/cronjobs.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(configService.getTypeOrmConfig()),
    CronjobsModule,
    CounterModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
