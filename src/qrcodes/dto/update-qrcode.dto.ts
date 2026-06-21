import { IsString, MaxLength, IsUrl } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateQrcodeDto {
  @ApiProperty({ example: 'https://example.com', maxLength: 2048 })
  @IsString()
  @IsUrl()
  @MaxLength(2048)
  url!: string;
}
