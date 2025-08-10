import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma';
import { DatabaseService } from 'src/database/database.service';
import type { role } from 'src/constants';

@Injectable()
export class UsersService {
    constructor(private readonly databaseService: DatabaseService) {}

    async create(createUserDto: Prisma.UsersCreateInput) {
        return this.databaseService.users.create({
            data: createUserDto
        });
    }

    async findAll(role?: role) {
        if(role) return this.databaseService.users.findMany({
            where: {
                role,
            }
        });
        return this.databaseService.users.findMany()
    }

    async findOne(id: string) {
        return this.databaseService.users.findUnique({
            where: {
                id,
            }
        });
    }

    async findByEmail(email: string) {
        return this.databaseService.users.findUnique({
            where: {
                email: email, 
            }
        })
    }

    async update(id: string, updateUserDto: Prisma.UsersUpdateInput) {
        return this.databaseService.users.update({
            where: {
                id,
            },
            data: updateUserDto
        });
    }

    async remove(id: string) {
        return this.databaseService.users.delete({
            where: {
                id,
            }
        })
    }
}
