import { IsNumber, IsString, MaxLength } from 'class-validator';

export class UserDto {
  @IsNumber()
  tg_id: number;
}

export class UpdateUserDto {
  @IsNumber()
  tg_id: number;
  @IsString()
  @MaxLength(512)
  description: string;
}
