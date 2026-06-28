import { Module } from '@nestjs/common';
import { PcdController } from './pcd.controller';
import { PcdService } from './pcd.service';

@Module({
  controllers: [PcdController],
  providers: [PcdService],
  exports: [PcdService],
})
export class PcdModule {}
