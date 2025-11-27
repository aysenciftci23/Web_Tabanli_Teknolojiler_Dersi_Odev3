import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Profile } from './profile.entity';
import { CreateProfileDto } from './dto/create_profile.dto';
import { UpdateProfileDto } from './dto/update_profile.dto';

@Injectable()
export class ProfilesService {
    constructor(
        @InjectRepository(Profile)
        private profilesRepository: Repository<Profile>,
    ) { }

    findAll(): Promise<Profile[]> {
        return this.profilesRepository.find();
    }

    async findOne(id: number): Promise<Profile> {
        const profile = await this.profilesRepository.findOne({ where: { id } });
        if (!profile) {
            throw new NotFoundException(`Profile with ID ${id} not found`);
        }
        return profile;
    }

    async create(createProfileDto: CreateProfileDto): Promise<Profile> {

        const profile = this.profilesRepository.create(createProfileDto);
        return await this.profilesRepository.save(profile);
    }

    async update(id: number, updateProfileDto: UpdateProfileDto, photoUrl?: string): Promise<Profile> {
        const profile = await this.findOne(id);

        const updateData: any = { ...updateProfileDto };
        if (photoUrl) {
            updateData.photo = photoUrl;
        }

        await this.profilesRepository.update(id, updateData);
        return this.findOne(id);
    }

    async remove(id: number): Promise<void> {
        const result = await this.profilesRepository.delete(id);
        if (result.affected === 0) {
            throw new NotFoundException(`Profile with ID ${id} not found`);
        }
    }
}