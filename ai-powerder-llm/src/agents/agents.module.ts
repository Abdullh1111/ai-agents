import { Module } from '@nestjs/common';
import { GrokAgentService } from './grok_agent.service';
import { GrokService } from './grok.service';

@Module({})
export class AgentsModule {

  providers: [GrokAgentService, GrokService]
  exports: [GrokAgentService, GrokService]
}
