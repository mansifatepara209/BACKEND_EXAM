import {
    Body,
    Controller,
    Delete,
    Get,
    HttpCode,
    Param,
    ParseIntPipe,
    Patch,
    Post,
    UseGuards,
} from '@nestjs/common';
import {
    ApiBearerAuth,
    ApiOperation,
    ApiResponse,
    ApiTags,
} from '@nestjs/swagger';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from '../dto/create-ticket.dto';
import { AssignDto } from '../dto/assign.dto';
import { UpdateStatusDto } from '../dto/update-status.dto';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import { CurrentUser } from '../common/current-user.decorator';

@ApiTags('Tickets')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('tickets')
export class TicketsController {
    constructor(private readonly ticketsService: TicketsService) { }

    @Post()
    @Roles('USER', 'MANAGER')
    @HttpCode(201)
    async create(@Body() dto: CreateTicketDto, @CurrentUser() user: any) {
        return this.ticketsService.create(dto, user.id);
    }

    @Get()
    @Roles('MANAGER', 'SUPPORT', 'USER')
    async findAll(@CurrentUser() user: any) {
        return this.ticketsService.findAll(user);
    }

    @Patch(':id/assign')
    @Roles('MANAGER', 'SUPPORT')
    async assign(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: AssignDto,
        @CurrentUser() user: any,
    ) {
        return this.ticketsService.assign(id, dto, user.id, user.role);
    }

    @Patch(':id/status')
    @Roles('MANAGER', 'SUPPORT')
    async updateStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateStatusDto,
        @CurrentUser() user: any,
    ) {
        return this.ticketsService.updateStatus(id, dto, user.id);
    }

    @Delete(':id')
    @Roles('MANAGER')
    @HttpCode(204)
    async delete(@Param('id', ParseIntPipe) id: number) {
        await this.ticketsService.delete(id);
    }
}
