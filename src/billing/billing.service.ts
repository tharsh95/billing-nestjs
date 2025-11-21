import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThanOrEqual } from 'typeorm';
import { BillingRecord, BillingStatus } from '../entities/billing-record.entity';
import { User, UserStatus } from '../entities/user.entity';
import { UserWallet } from '../entities/user-wallet.entity';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class BillingService {
    private readonly logger = new Logger(BillingService.name);
    private readonly prices = {
        vm: 0.02,
        volume: 0.01,
        network: 0.005,
    };
    private readonly retryDelays = [10, 20, 40, 80, 160]; // minutes

    constructor(
        @InjectRepository(BillingRecord)
        private billingRepository: Repository<BillingRecord>,
        @InjectRepository(User)
        private userRepository: Repository<User>,
        @InjectRepository(UserWallet)
        private walletRepository: Repository<UserWallet>,
    ) { }

    @Cron(CronExpression.EVERY_HOUR)
    async processHourlyLogs() {
        const logPath = path.join(process.cwd(), 'usage_logs.json');
        if (!fs.existsSync(logPath)) {
            this.logger.warn('usage_logs.json not found');
            return;
        }

        const logs = JSON.parse(fs.readFileSync(logPath, 'utf8'));
        const results: any[] = [];

        for (const log of logs) {
            const amount = log.unitsUsed * (this.prices[log.resourceType] || 0);

            // Create billing record
            const record = this.billingRepository.create({
                userId: log.userId,
                resourceType: log.resourceType,
                amount: amount,
                status: BillingStatus.PENDING,
            });
            await this.billingRepository.save(record);

            // Attempt charge
            const result = await this.attemptCharge(record);
            results.push({
                userId: log.userId,
                type: log.resourceType,
                amount: amount.toFixed(2),
                result: result ? 'PAID' : 'FAILED -> retry',
            });
        }
        return results;
    }

    async attemptCharge(record: BillingRecord): Promise<boolean> {
        const wallet = await this.walletRepository.findOne({ where: { userId: record.userId } });

        if (wallet && wallet.balance >= record.amount) {
            wallet.balance -= record.amount;
            await this.walletRepository.save(wallet);

            record.status = BillingStatus.PAID;
            record.nextRetryAt = null;
            await this.billingRepository.save(record);
            return true;
        } else {
            record.status = BillingStatus.FAILED;
            if (record.retryCount < 5) {
                const delayMinutes = this.retryDelays[record.retryCount];
                const nextRetry = new Date();
                nextRetry.setMinutes(nextRetry.getMinutes() + delayMinutes);
                record.nextRetryAt = nextRetry;
                record.retryCount++;
            } else {
                // Max retries reached, suspend user
                await this.suspendUser(record.userId);
                record.nextRetryAt = null; // Stop retrying
            }
            await this.billingRepository.save(record);
            return false;
        }
    }
    async processRetries() {
        const now = new Date();
        const recordsToRetry = await this.billingRepository.find({
            where: {
                status: BillingStatus.FAILED,
            },
        });
        for (const record of recordsToRetry) {
            await this.attemptCharge(record);
        }
        return { processed: recordsToRetry.length };
    }

    async suspendUser(userId: string) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (user) {
            user.status = UserStatus.SUSPENDED;
            await this.userRepository.save(user);
            this.logger.log(`User ${userId} suspended due to payment failure.`);
        }
    }

    async findAll() {
        return this.billingRepository.find();
    }

    async findByUser(userId: string) {
        return this.billingRepository.find({ where: { userId } });
    }
}
