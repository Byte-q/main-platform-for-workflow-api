import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './local.strategy';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from './jwt.strategy';
import { APP_GUARD } from '@nestjs/core';

const JWT_SECRET = process.env.ACCESS_TOKEN_SECRET;
if(!JWT_SECRET) throw new Error('JWT must provided')
@Module({
  imports: [
    UsersModule, 
    PassportModule, 
    JwtModule.register({
      global: true,
      secret: JWT_SECRET,
      signOptions: { expiresIn: '15m'}
    })
  ],
  providers: [AuthService, LocalStrategy, {
    provide: APP_GUARD,
    useClass: JwtStrategy,
  }]
})
export class AuthModule {}
