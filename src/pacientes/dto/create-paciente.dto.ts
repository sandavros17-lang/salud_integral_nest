import { ApiProperty } from '@nestjs/swagger'
import {
  IsDateString,
  IsEmail,
  IsNotEmpty,
  IsString,
} from 'class-validator'

export class CreatePacienteDto {
  @ApiProperty({ example: '1144001122' })
  @IsString()
  @IsNotEmpty({ message: 'El documento de identidad es obligatorio' })
  documentoIdentidad: string

  @ApiProperty({ example: 'Ana' })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  nombre: string

  @ApiProperty({ example: 'Gómez' })
  @IsString()
  @IsNotEmpty({ message: 'El apellido es obligatorio' })
  apellido: string

  @ApiProperty({ example: '1995-06-15' })
  @IsDateString({}, { message: 'La fecha de nacimiento debe ser una fecha válida' })
  fechaNacimiento: string

  @ApiProperty({ example: '3150001122' })
  @IsString()
  @IsNotEmpty({ message: 'El teléfono es obligatorio' })
  telefono: string

  @ApiProperty({ example: 'Calle 5 # 45-10, Cali' })
  @IsString()
  @IsNotEmpty({ message: 'La dirección es obligatoria' })
  direccion: string

  @ApiProperty({ example: 'ana.gomez@correo.com' })
  @IsEmail({}, { message: 'El correo no tiene un formato válido' })
  correo: string
}