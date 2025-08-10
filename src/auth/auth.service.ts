import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import * as bcrypt from 'bcrypt'
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private usersService: UsersService, private jwtService: JwtService) {}

    async validateUser(email: string, pass: string) {
        const user = await this.usersService.findByEmail(email);
        if(!user) throw new UnauthorizedException();
        const passwordMatch = await bcrypt.compare(pass, user.password);
        if (!passwordMatch) throw new UnauthorizedException();
        const { password, ...result } = user;
        return result;
    }

    async login(user: any) {
        const payload = { firstName: user.firstName, lastName: user.lastName, sub: user.id, tenantId: user.tenantId, role: user.role };
        const JWT_SECRET = process.env.ACCESS_TOKEN_SECRET;
        
        return {
            accessToken: await this.jwtService.signAsync(payload, { secret: JWT_SECRET}),
            user
        };
    }
}
