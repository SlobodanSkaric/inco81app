import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AuthUserServices } from './auth.user.services';
import { Users } from 'src/entitets/entities/Users';
import { Customers } from 'src/entitets/entities/Customers';
import { UserService } from '../user/user.service';
import { Role } from 'src/common/enums/role.enum';

describe('AuthUserServices', () => {
  let service: AuthUserServices;
  let usersQueryBuilder: {
    where: jest.Mock;
    addSelect: jest.Mock;
    getOne: jest.Mock;
  };
  let customersQueryBuilder: {
    where: jest.Mock;
    addSelect: jest.Mock;
    getOne: jest.Mock;
  };
  let usersRepository: { createQueryBuilder: jest.Mock };
  let customersRepository: { createQueryBuilder: jest.Mock };
  let userService: { findUserById: jest.Mock };

  beforeEach(async () => {
    usersQueryBuilder = {
      where: jest.fn().mockReturnThis(),
      addSelect: jest.fn().mockReturnThis(),
      getOne: jest.fn(),
    };
    customersQueryBuilder = {
      where: jest.fn().mockReturnThis(),
      addSelect: jest.fn().mockReturnThis(),
      getOne: jest.fn(),
    };
    usersRepository = {
      createQueryBuilder: jest.fn().mockReturnValue(usersQueryBuilder),
    };
    customersRepository = {
      createQueryBuilder: jest.fn().mockReturnValue(customersQueryBuilder),
    };
    userService = {
      findUserById: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthUserServices,
        { provide: UserService, useValue: userService },
        { provide: getRepositoryToken(Users), useValue: usersRepository },
        { provide: getRepositoryToken(Customers), useValue: customersRepository },
      ],
    }).compile();

    service = module.get<AuthUserServices>(AuthUserServices);
  });

  it('loads staff credentials with normalized email and password select', async () => {
    const user = { userId: 1, email: 'admin@example.com', password: 'hash' };
    usersQueryBuilder.getOne.mockResolvedValue(user);

    const result = await service.getCredentialsUserByEmail('  Admin@Example.com ');

    expect(usersRepository.createQueryBuilder).toHaveBeenCalledWith('users');
    expect(usersQueryBuilder.where).toHaveBeenCalledWith('users.email = :email', {
      email: 'admin@example.com',
    });
    expect(usersQueryBuilder.addSelect).toHaveBeenCalledWith('users.password');
    expect(result).toBe(user);
  });

  it('returns null when staff credentials are missing', async () => {
    usersQueryBuilder.getOne.mockResolvedValue(null);

    await expect(service.getCredentialsUserByEmail('missing@example.com')).resolves.toBeNull();
  });

  it('loads customer credentials by contactEmail with password select', async () => {
    const customer = { customerId: 7, contactEmail: 'customer@example.com', password: 'hash' };
    customersQueryBuilder.getOne.mockResolvedValue(customer);

    const result = await service.getCredentialsCustomersByEmail('  Customer@Example.com ');

    expect(customersRepository.createQueryBuilder).toHaveBeenCalledWith('customers');
    expect(customersQueryBuilder.where).toHaveBeenCalledWith('customers.contactEmail = :email', {
      email: 'customer@example.com',
    });
    expect(customersQueryBuilder.addSelect).toHaveBeenCalledWith('customers.password');
    expect(result).toBe(customer);
  });

  it('returns null when customer credentials are missing', async () => {
    customersQueryBuilder.getOne.mockResolvedValue(null);

    await expect(service.getCredentialsCustomersByEmail('missing@example.com')).resolves.toBeNull();
  });

  it('findByIdAndRole returns the user only when role matches', async () => {
    userService.findUserById.mockResolvedValue({ userId: 3, role: Role.ADMIN });

    await expect(service.findByIdAndRole(3, Role.ADMIN)).resolves.toEqual({
      userId: 3,
      role: Role.ADMIN,
    });
    await expect(service.findByIdAndRole(3, Role.USER)).resolves.toBeNull();
  });
});
