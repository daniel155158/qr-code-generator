import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Redirect,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { QrcodesService } from './qrcodes.service';
import { QrCode } from './qrcode.entity';
import { CreateQrcodeDto } from './dto/create-qrcode.dto';
import { UpdateQrcodeDto } from './dto/update-qrcode.dto';

@ApiTags('QR Codes')
@Controller('qrcodes')
export class QrcodesController {
  constructor(private readonly qrcodesService: QrcodesService) {}

  @Post()
  @ApiOperation({ summary: '建立 QR Code' })
  @ApiResponse({ status: 201, type: QrCode })
  create(@Body() dto: CreateQrcodeDto) {
    return this.qrcodesService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: '取得所有 QR Code' })
  @ApiResponse({ status: 200, type: [QrCode] })
  findAll() {
    return this.qrcodesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: '取得單一 QR Code' })
  @ApiResponse({ status: 200, type: QrCode })
  @ApiResponse({ status: 404, description: 'Not found' })
  findOne(@Param('id') id: string) {
    return this.qrcodesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新 QR Code 的 URL' })
  @ApiResponse({ status: 200, type: QrCode })
  @ApiResponse({ status: 404, description: 'Not found' })
  update(@Param('id') id: string, @Body() dto: UpdateQrcodeDto) {
    return this.qrcodesService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: '刪除 QR Code' })
  @ApiResponse({ status: 204, description: 'Deleted' })
  @ApiResponse({ status: 404, description: 'Not found' })
  remove(@Param('id') id: string) {
    return this.qrcodesService.remove(id);
  }
}

@ApiTags('Redirect')
@Controller('r')
export class RedirectController {
  constructor(private readonly qrcodesService: QrcodesService) {}

  @Get(':shortCode')
  @Redirect()
  @ApiOperation({ summary: '掃描 QR Code 後導向原始 URL' })
  @ApiParam({ name: 'shortCode', example: 'aB3dEf7g' })
  @ApiResponse({ status: 302, description: 'Redirect to original URL' })
  async redirect(@Param('shortCode') shortCode: string) {
    const qrCode = await this.qrcodesService.findByShortCode(shortCode);
    return { url: qrCode.url };
  }
}
