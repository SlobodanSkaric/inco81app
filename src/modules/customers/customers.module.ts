import { Module } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { Type } from 'class-transformer';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Customers } from 'src/entitets/entities/Customers';
import { CustomersController } from './customers.controller';
import { RedisModule } from '../redis/redis.module';
import { AuthService } from '../auth/auth.service';

@Module({
  imports: [TypeOrmModule.forFeature([Customers]), RedisModule],
  providers: [CustomersService],
  controllers: [CustomersController],
  exports: [CustomersService]
})
export class CustomersModule {}
