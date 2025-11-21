 import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';

@Entity()
export class UserWallet {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'float', default: 0 })
    balance: number;

    @OneToOne(() => User, (user) => user.wallet)
    @JoinColumn()
    user: User;

    @Column()
    userId: string;
}
