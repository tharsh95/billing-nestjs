import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BillingService } from './billing.service';
import { BillingController } from './billing.controller';
import { BillingRecord } from '../entities/billing-record.entity';
import { User } from '../entities/user.entity';
import { UserWallet } from '../entities/user-wallet.entity';

@Module({
    imports: [TypeOrmModule.forFeature([BillingRecord, User, UserWallet])],
    controllers: [BillingController],
    providers: [BillingService],
})
export class BillingModule { }
