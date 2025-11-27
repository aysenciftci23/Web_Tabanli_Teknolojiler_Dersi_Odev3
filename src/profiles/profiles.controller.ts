import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    BadRequestException,
    UsePipes,
    ValidationPipe,
} from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { CreateProfileDto } from './dto/create_profile.dto'; // DOSYA ADI DOĞRU MU?
import { UpdateProfileDto } from './dto/update_profile.dto';

@Controller('profiles')
export class ProfilesController {
    constructor(private readonly profilesService: ProfilesService) { }

    @Post()
    @UsePipes(new ValidationPipe())
    async create(@Body() createProfileDto: CreateProfileDto) {
        // Password confirmation check
        if (createProfileDto.password !== createProfileDto.confirmPassword) {
            throw new BadRequestException('Password and confirm password do not match');
        }


        return this.profilesService.create(createProfileDto);
    }

    @Get()
    findAll() {
        return this.profilesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.profilesService.findOne(+id);
    }

    @Patch(':id')
    async update(
        @Param('id') id: string,
        @Body() updateProfileDto: UpdateProfileDto,
    ) {
        if (updateProfileDto.password && updateProfileDto.password !== updateProfileDto.confirmPassword) {
            throw new BadRequestException('Password and confirm password do not match');
        }

        return this.profilesService.update(+id, updateProfileDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.profilesService.remove(+id);
    }
}