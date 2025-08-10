import { Injectable } from '@nestjs/common';
import { Prisma } from 'generated/prisma';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class WorkflowService {
    constructor(private readonly databaseService: DatabaseService) {}

    async create(createWorkflowDto: Prisma.WorkflowsCreateInput) {
        return this.databaseService.workflows.create({
            data: createWorkflowDto
        });
    }

    async findAll() {
        return this.databaseService.workflows.findMany()
    };

    async findOne(id: string) {
        return this.databaseService.workflows.findUnique({
            where: {
                id,
            }
        });
    }

    async update(id: string, updateWorkflowDto: Prisma.WorkflowsUpdateInput) {
        return this.databaseService.workflows.update({
            where: {
                id,
            },
            data: updateWorkflowDto
        });
    }

    async remove(id: string) {
        return this.databaseService.workflows.delete({
            where: {
                id,
            }
        })
    }
}
