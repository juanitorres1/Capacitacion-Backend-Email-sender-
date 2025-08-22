import { Controller, Get, Put, Body, UseGuards, Param } from '@nestjs/common';
import { AdminsService } from './admins.service';
import { JwtAuthGuard } from '../guards/auth.guard';
import { AdminGuard } from '../guards/admin.guard';

@Controller('admins')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminsController {
    constructor(private readonly adminsService: AdminsService) {}

    @Put('users/:id/role')
    async setRole(
        @Param('id') id: string,
        @Body() body: { role: string }
    ) {
        return this.adminsService.setRole(parseInt(id), body.role);
    }

    @Get('list')
    async findAllAdmins() {
        return this.adminsService.findAllAdmins();
    }

    @Get('stats')
    async getUsersStats() {
        return this.adminsService.getUsersStats();
    }
}