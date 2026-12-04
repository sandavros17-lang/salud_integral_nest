import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { createRequire } from 'node:module'
import { AppController } from './app.controller.js'
import { AppService } from './app.service.js'
import { PrismaModule } from './prisma/prisma.module.js'
import { PacientesModule } from './pacientes/pacientes.module.js'
import { MedicosModule } from './medicos/medicos.module.js'
import { AuthModule } from './auth/auth.module.js'
import { CitasModule } from './citas/citas.module.js'

const require = createRequire(import.meta.url)
const Joi = require('joi') as typeof import('joi')

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: Joi.object({
        DATABASE_URL: Joi.string().required(),
        JWT_SECRET: Joi.string().min(10).required(),
        PORT: Joi.number().default(3000),
      }),
    }),
    PrismaModule,
    PacientesModule,
    MedicosModule,
    AuthModule,
    CitasModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}