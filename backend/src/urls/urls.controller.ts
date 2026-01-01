import { Controller, Post, Body, Get, Param, Res } from '@nestjs/common';
import { type Response } from 'express';
import { UrlsService } from './urls.service';
import { CreateUrlDto } from './dtos/create-url.dto';

@Controller()
export class UrlsController {
  constructor(private readonly urlsService: UrlsService) {}

  @Post('urls')
  async create(@Body() dto: CreateUrlDto) {
    return this.urlsService.create(dto.originalUrl);
  }

  @Get(':code')
  async redirect(@Param('code') code: string, @Res() res: Response) {
    const originalUrl = await this.urlsService.findByCode(code);
    return res.redirect(originalUrl);
  }

  @Get('urls/:code/stats')
  async stats(@Param('code') code: string) {
    return this.urlsService.stats(code);
  }
}
