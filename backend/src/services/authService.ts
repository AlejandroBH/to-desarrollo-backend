import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { AppDataSource } from '../config/data-source';
import { User } from '../entities/User';
import { config } from '../config/environment';

const userRepository = AppDataSource.getRepository(User);

export class AuthService {
  static async register(userData: {
    name: string;
    email: string;
    password: string;
  }) {
    const { name, email, password } = userData;

    // Check if user exists
    const existingUser = await userRepository.findOne({
      where: { email },
    });

    if (existingUser) {
      throw new Error('User already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = userRepository.create({
      name,
      email,
      password: hashedPassword,
    });

    await userRepository.save(user);

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    // Generate token
    const token = this.generateToken(user.id);

    return { user: userWithoutPassword, token };
  }

  static async login(credentials: { email: string; password: string }) {
    const { email, password } = credentials;

    // Find user
    const user = await userRepository.findOne({
      where: { email },
    });

    if (!user) {
      throw new Error('Invalid credentials');
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      throw new Error('Invalid credentials');
    }

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    // Generate token
    const token = this.generateToken(user.id);

    return { user: userWithoutPassword, token };
  }

  static async getUserById(userId: string) {
    const user = await userRepository.findOne({
      where: { id: userId },
      select: ['id', 'name', 'email', 'avatar', 'createdAt'],
    });

    return user;
  }

  static generateToken(userId: string): string {
    // @ts-expect-error - TypeScript tiene problemas con la inferencia de tipos de jsonwebtoken
    return jwt.sign(
      { userId },
      config.jwtSecret,
      { expiresIn: config.jwtExpiresIn }
    );
  }

  static verifyToken(token: string) {
    try {
      return jwt.verify(token, config.jwtSecret) as { userId: string };
    } catch (error) {
      throw new Error('Invalid token');
    }
  }
}
