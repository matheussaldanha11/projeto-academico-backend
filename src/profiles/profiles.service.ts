import { Injectable, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateProfileDto } from './dto/create-profile.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';

@Injectable()
export class ProfilesService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateProfileDto) {
    // Verificar se o usuário existe
    const user = await this.prisma.user.findUnique({
      where: { id: data.userId },
    });

    if (!user) {
      throw new BadRequestException('User does not exist.');
    }

    // Verificar se já existe perfil
    const existing = await this.prisma.profile.findUnique({
      where: { userId: data.userId },
    });

    if (existing) {
      throw new ConflictException('User already has a profile.');
    }

    return this.prisma.profile.create({
      data: {
        fullName: data.fullName,
        avatarUrl: data.avatarUrl,
        birthDate: data.birthDate ? new Date(data.birthDate) : undefined,
        userId: data.userId,
      },
    });
  }

  async findOne(id: number) {
    const profile = await this.prisma.profile.findUnique({
      where: { id },
    });

    if (!profile) {
      throw new NotFoundException('Profile not found.');
    }

    return profile;
  }

  async update(id: number, data: UpdateProfileDto) {
    const profile = await this.prisma.profile.findUnique({
      where: { id },
    });

    if (!profile) {
      throw new NotFoundException('Profile not found.');
    }

    return this.prisma.profile.update({
      where: { id },
      data: {
        fullName: data.fullName,
        avatarUrl: data.avatarUrl,
        birthDate: data.birthDate ? new Date(data.birthDate) : undefined,
      },
    });
  }
}
