import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';
import { SitesController } from './sites.controller';
@Module({ controllers: [HealthController, SitesController] })
export class AppModule {}
