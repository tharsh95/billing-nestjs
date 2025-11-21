import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

export enum BillingStatus {
    PENDING = 'PENDING',
    PAID = 'PAID',
    FAILED = 'FAILED',
}

@Entity()
export class BillingRecord {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    userId: string;

    @Column()
    resourceType: string;

    @Column({ type: 'float' })
    amount: number;

    @Column({
        type: 'simple-enum',
        enum: BillingStatus,
        default: BillingStatus.PENDING,
    })
    status: BillingStatus;

    @Column({ default: 0 })
    retryCount: number;

    @Column({ type: 'datetime', nullable: true })
    nextRetryAt: Date | null;

    @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;
}
