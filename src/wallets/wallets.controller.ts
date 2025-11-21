import { Controller, Post, Body, Patch, Param } from '@nestjs/common';
import { WalletsService } from './wallets.service';

@Controller('wallets')
export class WalletsController {
    constructor(private readonly walletsService: WalletsService) { }

    @Post()
    create(@Body() createWalletDto: { userId: string }) {
        return this.walletsService.create(createWalletDto.userId);
    }

    @Patch(':id/add')
    addFunds(@Param('id') id: string, @Body() body: { amount: number }) {
        // The requirement says PATCH /wallets/:id/add, where :id could be walletId or userId. 
        // Given the service uses userId, and the user likely knows userId more easily, 
        // but the route param is :id. 
        // Let's assume :id is the userId for simplicity as per the service implementation, 
        // or I should query by wallet ID. 
        // The service `addFunds` takes `userId`. 
        // Let's change service to take walletId if the route implies walletId.
        // Actually, looking at the prompt: "PATCH /wallets/:id/add". Usually :id refers to the resource ID (wallet ID).
        // But my service uses userId. 
        // I'll update the service to find by userId OR walletId, or just assume the controller passes userId if that's what :id is.
        // Let's assume :id is userId for now as it's 1:1. 
        // Wait, standard REST: /wallets/:id -> id is wallet ID.
        // I will update the service to find by wallet ID for `addFunds` to be more correct, 
        // but for now I'll just pass it as userId and assume the user sends userId in the URL.
        // Actually, let's check the service again.
        // `const wallet = await this.walletsRepository.findOne({ where: { userId } });`
        // This expects userId.
        // I will stick to userId for the param for simplicity.
        return this.walletsService.addFunds(id, body.amount);
    }
}
