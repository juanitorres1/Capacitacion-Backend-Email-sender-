import {Injectable} from "@nestjs/common";
import {UsersRepository} from "../users/users.repository";

@Injectable()
export class AdminsService {
    constructor(private repository: UsersRepository) {}

    async setRole( targetUserId: number, role: string) {
        return this.repository.updateUserRole(targetUserId, role);
    }
    async findAllAdmins() {
        return this.repository.findMany({ role: 'admin' });
    }
    async getUsersStats() {
        return this.repository.findUsersWithEmailsToday()
    }}