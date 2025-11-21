import { Entity, Column, PrimaryGeneratedColumn, OneToOne } from 'typeorm';
import { UserWallet } from './user-wallet.entity';

export enum UserStatus {
    ACTIVE = 'ACTIVE',
    SUSPENDED = 'SUSPENDED',
}

@Entity()
export class User {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    name: string;

    @Column({
        type: 'simple-enum',
        enum: UserStatus,
        default: UserStatus.ACTIVE,
    })
    status: UserStatus;

    @OneToOne(() => UserWallet, (wallet) => wallet.user)
    wallet: UserWallet;
}
