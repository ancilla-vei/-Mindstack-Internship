import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { SignupDto } from '../users/dto/signup.dto.js';
import { vi } from 'vitest';

describe('AuthController', () => {
  let controller: AuthController;
  const authService = {
    signup: vi.fn(),
    login: vi.fn(),
  };

  beforeEach(async () => {
    authService.signup.mockReset();
    authService.login.mockReset();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: authService }],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('delegates signup to the auth service', async () => {
    const signupDto: SignupDto = {
      name: 'Ancilla',
      email: 'ancilla@gmail.com',
      password: 'password123',
    };
    const result = { id: 1, name: signupDto.name, email: signupDto.email };
    authService.signup.mockResolvedValue(result);

    await expect(controller.signup(signupDto)).resolves.toEqual(result);
    expect(authService.signup).toHaveBeenCalledWith(signupDto);
  });
});
