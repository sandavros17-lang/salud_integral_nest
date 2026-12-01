import { Injectable, NotFoundException } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service.js'
import { PacientesService } from '../pacientes/pacientes.service.js'

@Injectable()
export class CitasService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly pacientesService: PacientesService,
  ) {}

  async create(data: {
    pacienteId: number
    medicoId: number
    fechaHora: string | Date
    motivo: string
    estado?: string
  }) {
    const paciente = await this.pacientesService.findOne(Number(data.pacienteId))
    if (!paciente) {
      throw new NotFoundException('El paciente no existe')
    }

    return this.prisma.cita.create({
      data: {
        pacienteId: Number(data.pacienteId),
        medicoId: Number(data.medicoId),
        fechaHora: new Date(data.fechaHora),
        motivo: data.motivo,
        ...(data.estado && { estado: data.estado }),
      },
    })
  }

  findAll() {
    return this.prisma.cita.findMany()
  }
}