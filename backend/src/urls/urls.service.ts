import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Url } from './schemas/urls.schema';
import { nanoid } from 'nanoid';
import { redis } from '../redis/redis.client';

@Injectable()
export class UrlsService {
  constructor(
    @InjectModel(Url.name) private urlModel: Model<Url>,
  ) {}

  async create(originalUrl: string) {
    const shortCode = nanoid(7);

    return this.urlModel.create({
      originalUrl,
      shortCode,
    });
  }

  async findByCode(code: string) {
    // 1️⃣ Redis first
    const cachedUrl = await redis.get(code);

    if (cachedUrl) {
      console.log('REDIS HIT:', code);

      this.urlModel
        .updateOne({ shortCode: code }, { $inc: { clicks: 1 } })
        .catch(() => {});

      return cachedUrl;
    }

    console.log('REDIS MISS:', code);

    // 2️⃣ MongoDB fallback
    const url = await this.urlModel.findOne({ shortCode: code });
    if (!url) throw new NotFoundException('URL not found');

    // 3️⃣ Cache in Redis
    await redis.set(code, url.originalUrl, 'EX', 3600);

    // 4️⃣ Update clicks async
    this.urlModel
      .updateOne({ shortCode: code }, { $inc: { clicks: 1 } })
      .catch(() => {});

    return url.originalUrl;
  }

  async stats(code: string) {
    return this.urlModel.findOne({ shortCode: code });
  }
}
