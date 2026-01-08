import { Module } from '@nestjs/common';
import { GrokAgentService } from './agents/grok_agent.service';
import { ConfigModule } from '@nestjs/config';
import { GrokService } from './agents/grok.service';
import { AgentsModule } from './agents/agents.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    AgentsModule,
  ],
})
export class AppModule {}
