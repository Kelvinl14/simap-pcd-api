import { ConfigService } from '@nestjs/config';
import { Strategy } from 'passport-jwt';
import { PrismaService } from '../../database/prisma.service';
interface JwtPayload {
    sub: string;
    email: string;
}
declare const JwtStrategy_base: new (...args: [opt: import("passport-jwt").StrategyOptionsWithRequest] | [opt: import("passport-jwt").StrategyOptionsWithoutRequest]) => Strategy & {
    validate(...args: any[]): unknown;
};
export declare class JwtStrategy extends JwtStrategy_base {
    private prisma;
    constructor(configService: ConfigService, prisma: PrismaService);
    validate(payload: JwtPayload): Promise<{
        institution: {
            number: string | null;
            id: string;
            name: string;
            cnpj: string;
            phone: string | null;
            email: string | null;
            zipCode: string | null;
            street: string | null;
            neighborhood: string | null;
            city: string;
            state: string;
            responsible: string | null;
            active: boolean;
            createdAt: Date;
            updatedAt: Date;
        } | null;
        id: string;
        name: string;
        email: string;
        active: boolean;
        createdAt: Date;
        updatedAt: Date;
        institutionId: string | null;
        role: import("@prisma/client").$Enums.Role;
    }>;
}
export {};
