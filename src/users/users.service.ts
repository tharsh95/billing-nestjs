import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, UserStatus } from '../entities/user.entity';
import { UserWallet } from '../entities/user-wallet.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository: Repository<User>,
        @InjectRepository(UserWallet)
        private userWalletRepository: Repository<UserWallet>,
    ) { }

    async create(id: string, name: string): Promise<User> {
        const user = this.usersRepository.create({ id, name });
        await this.usersRepository.save(user);

        // Create a wallet for the user automatically
        const wallet = this.userWalletRepository.create({ userId: user.id, user });
        await this.userWalletRepository.save(wallet);

        return (await this.usersRepository.findOne({ where: { id: user.id }, relations: ['wallet'] }))!;
    }

    async findAll(): Promise<User[]> {
        return this.usersRepository.find({ relations: ['wallet'] });
    }

    async suspend(id: string): Promise<User> {
        const user = await this.usersRepository.findOne({ where: { id } });
        if (!user) throw new NotFoundException('User not found');
        user.status = UserStatus.SUSPENDED;
        return this.usersRepository.save(user);
    }

    async activate(id: string): Promise<User> {
        const user = await this.usersRepository.findOne({ where: { id } });
        if (!user) throw new NotFoundException('User not found');
        user.status = UserStatus.ACTIVE;
        return this.usersRepository.save(user);
    }
}
