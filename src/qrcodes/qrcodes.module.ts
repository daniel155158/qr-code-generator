import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QrCode } from './qrcode.entity';
import { QrcodesService } from './qrcodes.service';
import { QrcodesController, RedirectController } from './qrcodes.controller';

@Module({
  imports: [TypeOrmModule.forFeature([QrCode])],
  controllers: [QrcodesController, RedirectController],
  providers: [QrcodesService],
})
export class QrcodesModule {}
