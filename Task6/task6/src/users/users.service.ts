import {
    Injectable,
    ConflictException
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from './entities/user.entity.js';
import { SignupDto } from './dto/signup.dto.js';

import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {

    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>
    ) {}

    async create(signupDto: SignupDto) {

        const existingUser = await this.userRepository.findOne({
            where: { email: signupDto.email }
        });

        if (existingUser) {
            throw new ConflictException('Email already registered');
        }

        const hashedPassword = await bcrypt.hash(
            signupDto.password,
            10
        );

        const user = this.userRepository.create({
            ...signupDto,
            password: hashedPassword
        });

        const savedUser = await this.userRepository.save(user);

        const { password, ...result } = savedUser;

        return result;
    }

    async findByEmail(email: string) {

        return this.userRepository
            .createQueryBuilder('user')
            .addSelect('user.password')
            .where('user.email = :email', { email })
            .getOne();
    }
}