import {Injectable} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import {UsersRepository} from "./users.repository";


@Injectable()
export class UsersService {
    constructor(private repository: UsersRepository) {}

    async create(data: CreateUserDto) {
        return this.repository.create(data);
    }

    async findAll() {
        return this.repository.findMany();
    }

    async findOne(id: number) {
        return this.repository.findById(id);
    }

    async update(id: number, data: Partial<any>) {
        return this.repository.update(id, data);
    }

    async remove(id: number) {
        return this.repository.delete(id);
    }

}
