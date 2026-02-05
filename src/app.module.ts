import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { GolfModule } from './golf/golf.module';

@Module({
  imports: [GolfModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
