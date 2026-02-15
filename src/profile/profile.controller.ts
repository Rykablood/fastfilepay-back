import { Body, Controller, Patch, Post } from '@nestjs/common';
import { UpdateUserDto, UserDto } from './dto/user.dto';
import { ProfileService } from './profile.service';

@Controller('profile')
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Post('')
  async getProfile(@Body() dto: UserDto) {
    return await this.profileService.getProfile(dto.tg_id);
  }

  @Post('/briefcase')
  async getBriefcase(@Body() dto: UserDto) {
    return await this.profileService.getBriefcase(dto.tg_id);
  }

  @Patch('/update')
  async updateProfile(@Body() dto: UpdateUserDto) {
    return await this.profileService.updateProfile(dto);
  }
}
