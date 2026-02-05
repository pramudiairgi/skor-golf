import { Module } from '@nestjs/common';
import { GolfService } from './golf.service';
import { GolfController } from './golf.controller';

@Module({
  providers: [GolfService],
  controllers: [GolfController]
})
export class GolfModule {}
