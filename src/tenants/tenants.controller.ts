import { Controller, Get, Post, Patch, Body, Query, Param, Delete } from '@nestjs/common';
import { Prisma } from 'generated/prisma';
import { TenantsService } from './tenants.service';

@Controller('tenants')
export class TenantsController {
    constructor(private readonly tenantService: TenantsService) {}

    @Post()
    create(@Body() createTenantDto: Prisma.TenantsCreateInput) {
        return this.tenantService.create(createTenantDto);
    }

    @Get()
    findAll() {
        return this.tenantService.findAll();
    }

    @Get(':id')
    findOne(@Query('id') id: string) {
        return this.tenantService.findOne(id);
    }

    @Patch(':id')
    update(@Query('id') id: string, @Body() updateTenantDto: Prisma.TenantsUpdateInput) {
        return this.tenantService.update(id, updateTenantDto);
    }

    @Delete(':id')
    delete(@Query('id') id: string) {
        return this.tenantService.remove(id);
    }
}
