import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { UpdateUserDto } from './dto/user.dto';

@Injectable()
export class ProfileService {
  constructor(private readonly prismaService: PrismaService) {}

  async getProfile(tgId: number) {
    // Атомарно: создаём, если нет; возвращаем, если есть
    const user = await this.prismaService.user.upsert({
      where: { tgId },
      create: {
        tgId,
      },
      update: {},
    });

    return user;
  }

  async getBriefcase(tgId: number) {
    // Атомарно: создаём, если нет; возвращаем, если есть
    const user = await this.prismaService.user.upsert({
      where: { tgId },
      create: { tgId },
      update: {},
    });

    const briefcase = await this.prismaService.briefcase.upsert({
      where: { ownerId: user.id },
      create: { ownerId: user.id },
      update: {},
    });
    return briefcase;
  }

  async updateProfile(dto: UpdateUserDto) {
    const user = await this.prismaService.user.findUnique({
      where: { tgId: dto.tg_id },
    });

    if (!user) {
      throw new NotFoundException('Пользователь не найден!');
    }

    const update = await this.prismaService.user.update({
      where: { tgId: user.tgId },
      data: { description: dto.description },
    });

    return update;
  }
}
