import {Body, Controller, Get, Param, Post, Put, UnauthorizedException} from "@nestjs/common";
import {AuthService} from "./auth.service";


@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {}

    @Post('register')
    async register(
        @Body() body: { name: string; email: string; password: string },
    ) {
        const { name, email, password } = body;
        return this.authService.register(name, email, password);
    }

    @Post('login')
    async login(@Body() body: { email: string; password: string }) {
        const user = await this.authService.findUserByEmail(body.email);
        if (!user) throw new UnauthorizedException('Invalid credentials');

        const valid = await this.authService.validatePassword(body.password, user.password);
        if (!valid) throw new UnauthorizedException('Invalid credentials');

        return this.authService.login(user);
    }




}