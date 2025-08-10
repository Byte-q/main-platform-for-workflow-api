import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class TenantsService {
    constructor(private readonly databaseService: DatabaseService) {}

    async create(createTenantDto: Prisma.TenantsCreateInput) {
        return this.databaseService.tenants.create({
            data: createTenantDto
        });
    }

    async findAll() {
        return this.databaseService.tenants.findMany();
    }

    async findOne(id: string) {
        return this.databaseService.tenants.findFirst({
            where: {
                id
            }
        });
    }

    async update(id: string, updateTenantDto: Prisma.TenantsUpdateInput) {
        return this.databaseService.tenants.update({
            where: {
                id,
            },
            data: updateTenantDto,
        });
    }

    async remove(id: string) {
        return this.databaseService.tenants.delete({
            where: {
                id,
            }
        });
    }
}
