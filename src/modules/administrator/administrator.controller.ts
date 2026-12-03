import { Body, Controller, Get, Param, Post, Req, UseInterceptors } from '@nestjs/common';
import { AdministratorService } from './administrator.service';
import { AdministratorInfoDto } from './dto/administrator.info.dto';
import { ApiResponse } from 'src/misc/api.response.dto';
import { AdministratorAddDto } from './dto/administrator.add.dto';
import { Roles } from 'src/common/decorators/role.decorator';
import { Request } from 'express';
import { EditUserTimeOfWorkDto } from './dto/edit.user.timeofwork.dto';
import { DeleteUserTimeOfWorkDto } from './dto/delete.user.timeofwork';
import { OrdersService } from '../orders/orders.service';
import { DecideVacationDto } from '../vacation/dto/decide.vactions.dto';
import { Vacations } from 'src/entitets/entities/Vacations';
import { RedisService } from '../redis/redis.service';
import { CacheRedisIntrceptor } from 'src/common/interceptors/cache.redis.interceptor';
import { RequestVacationDto } from '../vacation/dto/rewquest.vactions.dto';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ApiAuth, ApiResult } from 'src/common/decorators/swagger.decorator';
import { OrderGetAllDto } from '../orders/dtos/order.get.all.dto';
import { TimeOfWorke } from 'src/entitets/entities/TimeOfWorke';
import { Premissions } from '../../common/enums/premisions.enums';
import { PremissionsDecorator } from '../../common/decorators/permissions.decorator';

@ApiTags('administrator')
@Controller('administrator')
export class AdministratorController {
    constructor(
        private readonly admiServices: AdministratorService,
        private readonly OrdersServices: OrdersService,
        private readonly RedisService: RedisService
    ){}

    @ApiOperation({ summary: 'Get all administrators' })
    @ApiAuth("administrator")
    @ApiResult(AdministratorInfoDto, { isArray: true })
    @UseInterceptors(CacheRedisIntrceptor)
    @Get("all")
    @Roles("administrator")
    @PremissionsDecorator(Premissions.READ)
    async getAllAdministrator(): Promise<AdministratorInfoDto[] | ApiResponse>{   
        const adminstratorsData =  await this.admiServices.getAllAdmin();
        return adminstratorsData;
    }

    @ApiOperation({ summary: 'Get logged-in administrator profile' })
    @ApiAuth("administrator")
    @ApiResult(AdministratorInfoDto)
    @UseInterceptors(CacheRedisIntrceptor)
    @Get("")
    @Roles("administrator")
    @PremissionsDecorator(Premissions.READ)
    async getAdminstratorById(@Req() req: Request): Promise<AdministratorInfoDto | ApiResponse>{
        const administratorId = req.user.id;

        const adminData = await this.admiServices.getById(administratorId);
        return adminData;
   
    }

    @ApiOperation({ summary: 'Create administrator' })
    @ApiAuth("superadministrator")
    @ApiResult(AdministratorInfoDto, { status: 201 })
    @Post("add")//add role and guards of superadmin
    @Roles("superadministrator")
    @PremissionsDecorator(Premissions.CREATE)
    async addAdministrator(@Body() data: AdministratorAddDto): Promise<AdministratorInfoDto | ApiResponse>{
        return await this.admiServices.addAdministratorServices(data);
    }

    @ApiOperation({ summary: "Retrieve user's time of work end date" })
    @ApiAuth("administrator")
    @ApiResult(TimeOfWorke, { status: 201, isArray: true })
    @Post("retrieve/timeofwork/")
    @Roles("administrator")
    @PremissionsDecorator(Premissions.READ)
    async retrieveUserTimeOfWork(@Body() data: EditUserTimeOfWorkDto, @Req() req: Request): Promise<TimeOfWorke[] | ApiResponse>{
        const userId = req.user.id;
        return await this.admiServices.retrieveUserTimeOfWork(data, userId);
    }

    @ApiOperation({ summary: "Update user's time of work end date" })
    @ApiAuth("administrator")
    @ApiResult(TimeOfWorke, { status: 201 })
    @Post("update/timeofwork")
    @Roles("administrator")
    @PremissionsDecorator(Premissions.UPDATE)
    async updateUserTimeOfWork(@Body() data: EditUserTimeOfWorkDto, @Req() req: Request): Promise<TimeOfWorke | ApiResponse>{
        return await this.admiServices.updateUserTimeOfWork(req.user.id, data);
    }

    @ApiOperation({ summary: "Delete user's time of work entry" })
    @ApiAuth("administrator")
    @ApiResult(TimeOfWorke, { status: 201 })
    @Post("delete/timeofwork")
    @Roles("administrator")
    @PremissionsDecorator(Premissions.DELETE)
    async deleteUserTimeOfWork(@Body() data: DeleteUserTimeOfWorkDto, @Req() req: Request): Promise<TimeOfWorke | ApiResponse>{
        const userId = req.user.id;
        return await this.admiServices.deleteUserTimeOfWork(data, userId);
    }

    @ApiOperation({ summary: 'Get all orders' })
    @ApiAuth("administrator", "superadministrator")
    @ApiResult(OrderGetAllDto, { isArray: true })
    @Get("get/allorders")
    @Roles("administrator", "superadministrator")
    @PremissionsDecorator(Premissions.READ)
    async getAllOrders(@Req() req: Request){
        return await this.OrdersServices.getAllOrders();
    }


    @ApiOperation({ summary: 'Edit administrator profile fields (retired)' })
    @ApiAuth("administrator")
    @Post("edit/adminstator")
    @Roles("administrator")
    @PremissionsDecorator(Premissions.UPDATE)
    async editAdministrator(@Body() data: AdministratorAddDto, @Req() req: Request): Promise<ApiResponse>{
        return new ApiResponse(
            "error",
            410,
            "This endpoint is retired. Use superadministrator flows to manage administrators.",
        );
    }

    @ApiOperation({ summary: 'Get vacation requests assigned to logged-in administrator' })
    @ApiAuth("administrator", "superadministrator")
    @ApiResult(RequestVacationDto, { isArray: true })
    @Get("getallvactions")
    @Roles("administrator", "superadministrator")
    @PremissionsDecorator(Premissions.READ)
    async getAllVactionsByAdministrators(@Req() req: Request):Promise<RequestVacationDto[] | ApiResponse>{
        return await this.admiServices.administratrosDecideUserVaction(req.user.id, req.user.role);
    }


    @ApiOperation({ summary: 'Approve or reject a vacation request' })
    @ApiAuth("administrator", "superadministrator")
    @ApiResult(Vacations, { status: 201 })
    @Post("vactions/decides")
    @Roles("administrator", "superadministrator")
    @PremissionsDecorator(Premissions.UPDATE)
    async administratrosDecideUserVaction2(@Body() data: DecideVacationDto, @Req() req: Request): Promise<Vacations | ApiResponse>{
        return await this.admiServices.editUserVactionbyAdmin(data, req.user.id, req.user.role);
    }
}
