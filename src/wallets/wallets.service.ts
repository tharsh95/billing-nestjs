import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserWallet } from '../entities/user-wallet.entity';

@Injectable()
export class WalletsService {
    constructor(
        @InjectRepository(UserWallet)
        private walletsRepository: Repository<UserWallet>,
    ) { }

    async create(userId: string): Promise<UserWallet> {
        const existing = await this.walletsRepository.findOne({ where: { userId } });
        if (existing) {
            return existing;
        }

        const wallet = this.walletsRepository.create({ userId });
        return this.walletsRepository.save(wallet);
    }

    async addFunds(userId: string, amount: number): Promise<UserWallet> {
        const wallet = await this.walletsRepository.findOne({ where: { userId } });
        if (!wallet) throw new NotFoundException('Wallet not found');
        wallet.balance += amount;
        return this.walletsRepository.save(wallet);
    }
}
