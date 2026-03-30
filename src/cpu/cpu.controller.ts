import { Controller, Get, Query } from '@nestjs/common';debugger

@Controller('cpu')
export class CpuController {
    @Get('burn')
    burnCpu(@Query('ms') ms = '5000'){
        const duration = Number(ms);
        const start = Date.now();

        // CPU INSTENSIVE LOOP
        while (Date.now() - start < duration) {
            Math.sqrt(Math.random() * 1000);
        }

        return {
            status: 'done',
            durationMs: duration,
        };
    }

}
