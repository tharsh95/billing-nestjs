import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { WalletsModule } from './wallets/wallets.module';
import { BillingModule } from './billing/billing.module';
import { User } from './entities/user.entity';
import { UserWallet } from './entities/user-wallet.entity';
import { BillingRecord } from './entities/billing-record.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [User, UserWallet, BillingRecord],
      synchronize: true,
    }),
    ScheduleModule.forRoot(),
    UsersModule,
    WalletsModule,
    BillingModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
