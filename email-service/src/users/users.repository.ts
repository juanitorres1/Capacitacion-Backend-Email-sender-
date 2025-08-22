import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User, Prisma } from '@prisma/client';

@Injectable()
export class UsersRepository {
    constructor(private prisma: PrismaService) {}

    async create(data: Prisma.UserCreateInput): Promise<User> {
        return this.prisma.user.create({ data });
    }

    async findById(id: number): Promise<User | null> {
        return this.prisma.user.findUnique({ where: { id } });
    }

    async findByEmail(email: string): Promise<User | null> {
        return this.prisma.user.findUnique({ where: { email } });
    }

    async findMany(where?: Prisma.UserWhereInput): Promise<User[]> {
        return this.prisma.user.findMany({ where });
    }

    async update(id: number, data: Prisma.UserUpdateInput): Promise<User> {
        return this.prisma.user.update({ where: { id }, data });
    }

    async delete(id: number): Promise<User> {
        return this.prisma.user.delete({ where: { id } });
    }

    async incrementEmailCount(id: number): Promise<User> {
        return this.prisma.user.update({
            where: { id },
            data: { emailsSent: { increment: 1 } }
        });
    }
    async resetEmailCount(id: number): Promise<User> {
        return this.prisma.user.update({
            where: { id },
            data: { emailsSent: 1 ,
            lastResetDate: new Date() }
        });
    }
    async updateUserRole(id: number, role: string): Promise<User> {
        return this.prisma.user.update({
            where: { id },
            data: { role }
        });
    }
    async findUsersWithEmailsToday() {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date();
        endOfDay.setHours(23, 59, 59, 999);

        return this.prisma.user.findMany({
            where: {
                emailsSent: { gt: 0 },
                lastResetDate: { gte: startOfDay, lte: endOfDay },
            },
            select: {
                id: true,
                name: true,
                emailsSent: true,
            }
        });
    }

}