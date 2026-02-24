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
import { CommentsService } from './comments.service';
import { CommentDto } from '../dto/comment.dto';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { RolesGuard } from '../common/roles.guard';
import { Roles } from '../common/roles.decorator';
import { CurrentUser } from '../common/current-user.decorator';

@ApiTags('Comments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller()
export class CommentsController {
    constructor(private readonly commentsService: CommentsService) { }

    @Post('tickets/:id/comments')
    @Roles('MANAGER', 'SUPPORT', 'USER')
    @HttpCode(201)
    async addComment(
        @Param('id', ParseIntPipe) ticketId: number,
        @Body() dto: CommentDto,
        @CurrentUser() user: any,
    ) {
        return this.commentsService.addComment(ticketId, dto, user);
    }

    @Get('tickets/:id/comments')
    @Roles('MANAGER', 'SUPPORT', 'USER')
    async getComments(
        @Param('id', ParseIntPipe) ticketId: number,
        @CurrentUser() user: any,
    ) {
        return this.commentsService.getComments(ticketId, user);
    }

    @Patch('comments/:id')
    @Roles('MANAGER', 'SUPPORT', 'USER')
    async updateComment(
        @Param('id', ParseIntPipe) commentId: number,
        @Body() dto: CommentDto,
        @CurrentUser() user: any,
    ) {
        return this.commentsService.updateComment(commentId, dto, user);
    }

    @Delete('comments/:id')
    @Roles('MANAGER', 'SUPPORT', 'USER')
    @HttpCode(204)
    async deleteComment(
        @Param('id', ParseIntPipe) commentId: number,
        @CurrentUser() user: any,
    ) {
        await this.commentsService.deleteComment(commentId, user);
    }
}