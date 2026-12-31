import { Controller, Get } from '@nestjs/common';
@Controller('health')
export class HealthController {
  @Get()
  getHealth() { return { status: 'ok', service: 'i1-smart-api', version: '0.1.0', timestamp: new Date().toISOString() }; }
}
