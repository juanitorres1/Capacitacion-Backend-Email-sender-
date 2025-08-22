import {Injectable} from "@nestjs/common";
import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import {UsersRepository} from "../users/users.repository";
const JWT_SECRET = process.env.JWT_SECRET;

@Injectable()
export class AuthService {
    constructor(private repository: UsersRepository) {}

    async findUserByEmail(email: string) {
        return await this.repository.findByEmail(email);
    }

    async validatePassword(password: string, hash: string) {
        return await bcrypt.compare(password, hash);
    }

    async login(user: any) {
        const payload = { id: user.id, email: user.email, role: user.role };
        return { access_token: jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' }) };
    }

    async register(name: string, email: string, password: string) {
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await this.repository.create({
            name,
            email,
            password: hashedPassword
        });
        const { password: _, ...result } = user;
        return result;
    }
}