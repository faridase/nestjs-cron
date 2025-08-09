/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { CronjobsService } from './cronjobs.service';
import { ScheduleModule } from '@nestjs/schedule';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
    imports:[
        ScheduleModule.forRoot(),
        HttpModule.register({
          timeout: 5000,
          maxRedirects: 5,
        }),
        // TypeOrmModule.forFeature([], 'default'), //If entities defined
        
    ],
    providers: [CronjobsService]
})
export class CronjobsModule {}
