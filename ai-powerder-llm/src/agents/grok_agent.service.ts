import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Groq from 'groq-sdk';

@Injectable()
export class GrokAgentService {
  private readonly client: Groq;

  constructor(configService: ConfigService) {
    const api_key = configService.get<string>('GROQ_API_KEY');

    if (!api_key) {
      throw new Error('GROQ_API_KEY is not defined in environment variables');
    }

    this.client = new Groq({ apiKey: api_key });
  }

  getClient(): Groq {
    return this.client;
  }
}
