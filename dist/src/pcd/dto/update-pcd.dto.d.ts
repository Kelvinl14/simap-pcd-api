import { Sex } from '@prisma/client';
import { CreateDisabilityDto } from './create-pcd.dto';
export declare class UpdatePcdDto {
    name?: string;
    cpf?: string;
    cns?: string;
    birthDate?: string;
    sex?: Sex;
    phone?: string;
    email?: string;
    zipCode?: string;
    street?: string;
    number?: string;
    neighborhood?: string;
    city?: string;
    state?: string;
    institutionId?: string;
    observations?: string;
    disabilities?: CreateDisabilityDto[];
}
