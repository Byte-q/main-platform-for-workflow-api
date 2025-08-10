import { Controller, Get, Post, Patch, Body, Query, Param, Delete } from '@nestjs/common';
import { Prisma } from 'generated/prisma';
import { WorkflowService } from './workflow.service';

@Controller('workflow')
export class WorkflowController {
    constructor(private readonly workflowService: WorkflowService) {}

    @Post()
    create(@Body() createWorkflowDto: Prisma.WorkflowsCreateInput) {
        return this.workflowService.create(createWorkflowDto);
    }

    @Get()
    findAll() {
        return this.workflowService.findAll();
    }


    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.workflowService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateWorkflowDto: Prisma.WorkflowsUpdateInput) {
        return this.workflowService.update(id, updateWorkflowDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.workflowService.remove(id);
    }
}
