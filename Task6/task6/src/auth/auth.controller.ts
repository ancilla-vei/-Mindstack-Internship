import { Body, Controller, Post } from '@nestjs/common';

import { LoginDto } from './dto/login.dto.js';
import { AuthService } from './auth.service.js';
import { SignupDto } from '../users/dto/signup.dto.js';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('signup')
    signup(@Body() signupDto: SignupDto) {
        return this.authService.signup(signupDto);
    }

    @Post('login')
    login(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto);
    }
}
