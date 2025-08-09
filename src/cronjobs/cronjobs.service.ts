/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

@Injectable()
export class CronjobsService {
    constructor(
        @InjectRepository(Entities) private readonly repository: Repository<Entities> //declare entities
    ){}
    
    /** Run cronjob **/
    /** Example update expired token **/ 
    /** format: second   minute   hour   day(month)   month    day(week) **/
    @Cron('*/1 * * * *', {name: 'updateExpired'})
    async updateExpiredToken(){
        const set = {
            status : 'expired'
        }
        await this.repository.createQueryBuilder('entities')
        .update(Entities)
        .andWhere('expired_time <= now()')
        .andWhere('status = :status',{status:"requested"})
        .update(set).execute().then(async result => {
          return result
        }).catch(err => { throw err})
    }

}
