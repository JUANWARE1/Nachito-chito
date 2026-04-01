import { Controller, Get, Post } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('health')
  getHealth() {
    return this.appService.getHealth();
  }

  @Get('debug-normalized-first-record')
  async getFirstNormalizedMockRecord() {
    return await this.appService.getFirstNormalizedMockRecord();
  }

  @Post('sync')
  async runSync() {
    return await this.appService.runSync();
  }

  @Get('logs')
  getLogs() {
    return this.appService.getLogs();
  }

  @Get('applications')
  getApplications() {
    return this.appService.getApplications();
  }
}