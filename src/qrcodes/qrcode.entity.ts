import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('qrcodes')
export class QrCode {
  @ApiProperty({ example: 'uuid-xxxx' })
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ApiProperty({ example: 'https://google.com' })
  @Column({ length: 2048 })
  url!: string;

  @ApiProperty({ example: 'aB3dEf7g' })
  @Column({ unique: true, length: 8 })
  shortCode!: string;

  @ApiProperty({ description: 'Base64 encoded QR code PNG image' })
  @Column({ type: 'text' })
  qrImage!: string;

  @ApiProperty()
  @CreateDateColumn()
  createdAt!: Date;

  @ApiProperty()
  @UpdateDateColumn()
  updatedAt!: Date;
}
