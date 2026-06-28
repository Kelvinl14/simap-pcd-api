import { DisabilityDegree, DisabilityType, Sex } from '@prisma/client';
export declare class CreateDisabilityDto {
    type: DisabilityType;
    degree?: DisabilityDegree;
    cid?: string;
    description?: string;
}
export declare class CreatePcdDto {
    name: string;
    cpf: string;
    cns?: string;
    birthDate?: string;
    sex?: Sex;
    phone?: string;
    email?: string;
    zipCode?: string;
    street?: string;
    number?: string;
    neighborhood?: string;
    city: string;
    state: string;
    institutionId?: string;
    observations?: string;
    disabilities: CreateDisabilityDto[];
}
