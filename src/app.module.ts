import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { PacientesModule } from './pacientes/pacientes.module.js';
import { MedicosModule } from './medicos/medicos.module.js';
import { AuthModule } from './auth/auth.module.js';
<<<<<<< HEAD

@Module({
  imports: [PrismaModule, PacientesModule, MedicosModule, AuthModule],
=======
import { CitasModule } from './citas/citas.module.js';

@Module({
  imports: [PrismaModule, PacientesModule, MedicosModule, AuthModule, CitasModule],
>>>>>>> feature/modulo-citas
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
