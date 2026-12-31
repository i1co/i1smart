import { Controller, Get } from '@nestjs/common';
@Controller('sites')
export class SitesController {
  @Get()
  listSites() { return [{ id: 'site-demo-001', name: 'Nhà mẫu I1 Smart', address: 'Công trình thử nghiệm', status: 'online', deviceCount: 4 }]; }
}
