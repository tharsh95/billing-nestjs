import { Controller, Get, Post, Param } from '@nestjs/common';
import { BillingService } from './billing.service';

@Controller('billing')
export class BillingController {
    constructor(private readonly billingService: BillingService) { }

    @Post('run-hourly')
    runHourly() {
        return this.billingService.processHourlyLogs();
    }

    @Post('run-retry')
    runRetry() {
        return this.billingService.processRetries();
    }

    @Get()
    findAll() {
        return this.billingService.findAll();
    }

    @Get(':userId')
    findByUser(@Param('userId') userId: string) {
        return this.billingService.findByUser(userId);
    }
}
