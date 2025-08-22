export class CreateAdminDto{
    readonly email: string;
    readonly name: string;
    readonly password?: string;
    readonly role: 'admin';


}