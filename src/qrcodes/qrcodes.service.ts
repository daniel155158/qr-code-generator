import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as QRCode from 'qrcode';
import { nanoid } from 'nanoid';
import { QrCode } from './qrcode.entity';
import { CreateQrcodeDto } from './dto/create-qrcode.dto';
import { UpdateQrcodeDto } from './dto/update-qrcode.dto';

@Injectable()
export class QrcodesService {
  constructor(
    @InjectRepository(QrCode)
    private readonly qrCodeRepository: Repository<QrCode>,
  ) {}

  async create(dto: CreateQrcodeDto): Promise<QrCode> {
    const shortCode = nanoid(8);
    const redirectUrl = `${process.env.APP_BASE_URL ?? 'http://localhost:3000'}/r/${shortCode}`;
    const qrImage = await QRCode.toDataURL(redirectUrl);

    const qrCode = this.qrCodeRepository.create({
      url: dto.url,
      shortCode,
      qrImage,
    });
    return this.qrCodeRepository.save(qrCode);
  }

  findAll(): Promise<QrCode[]> {
    return this.qrCodeRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<QrCode> {
    const qrCode = await this.qrCodeRepository.findOneBy({ id });
    if (!qrCode) throw new NotFoundException(`QR Code #${id} not found`);
    return qrCode;
  }

  async findByShortCode(shortCode: string): Promise<QrCode> {
    const qrCode = await this.qrCodeRepository.findOneBy({ shortCode });
    if (!qrCode) throw new NotFoundException(`Short code not found`);
    return qrCode;
  }

  async update(id: string, dto: UpdateQrcodeDto): Promise<QrCode> {
    const qrCode = await this.findOne(id);
    const redirectUrl = `${process.env.APP_BASE_URL ?? 'http://localhost:3000'}/r/${qrCode.shortCode}`;
    const qrImage = await QRCode.toDataURL(redirectUrl);

    qrCode.url = dto.url;
    qrCode.qrImage = qrImage;
    return this.qrCodeRepository.save(qrCode);
  }

  async remove(id: string): Promise<void> {
    const qrCode = await this.findOne(id);
    await this.qrCodeRepository.remove(qrCode);
  }
}
