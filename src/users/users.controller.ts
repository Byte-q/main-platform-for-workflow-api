import { Controller, Get, Post, Patch, Body, Query, Param, Delete, Request, Res, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { Prisma } from 'generated/prisma';
import type { role } from 'src/constants';
import bcrypt from 'bcrypt';
import { AuthService } from 'src/auth/auth.service';
import { type Response } from 'express';
import { AuthGuard } from '@nestjs/passport';
import { LocalAuthGuard } from 'src/auth/local-auth.guard';


@Controller('users')
export class UsersController {
    constructor(private readonly usersService: UsersService, private authService: AuthService) {}

    @Post()
    create(@Body() createUserDto: Prisma.UsersCreateInput) {
        // sult the password before saving
        createUserDto.password = bcrypt.hashSync(createUserDto.password, 10);
        return this.usersService.create(createUserDto);
    }
    @UseGuards(LocalAuthGuard)
    @Post('login')
    async login(@Request() req, @Res({ passthrough: true }) res: Response) {
    const data = this.authService.login(req.user); 
    const token = (await data).accessToken;
    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    return data;
  }

    @Get()
    findAll(@Query('role') role?: role) {
        return this.usersService.findAll(role);
    }

    @Get('email')
    findByEmail(@Body() body: { email: string }) {
        return this.usersService.findByEmail(body.email);
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.usersService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateUserDto: Prisma.UsersUpdateInput) {
        return this.usersService.update(id, updateUserDto)
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.usersService.remove(id);
    }

}
