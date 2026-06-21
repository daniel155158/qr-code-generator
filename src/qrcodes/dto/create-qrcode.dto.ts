import { IsString, MaxLength, IsUrl } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateQrcodeDto {
  @ApiProperty({ example: 'https://google.com', maxLength: 2048 })
  @IsString()
  @IsUrl()
  @MaxLength(2048)
  url!: string;
}
