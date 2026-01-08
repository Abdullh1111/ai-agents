import { Injectable } from '@nestjs/common';
import { GrokAgentService } from './grok_agent.service';

@Injectable()
export class GrokService {
  constructor(private readonly grok: GrokAgentService, private client) {
     client = grok.getClient();
  }

  async explain(topic: string): Promise<string> {

    const response = await this.client.chat.completions.create({
      model: 'llama3-8b-8192', // or make this configurable
      messages: [
        {
          role: 'user',
          content: `Explain "${topic}" in a simple, clear, and beginner-friendly way. Use analogies if helpful.`,
        },
      ],
      temperature: 0.3,
      max_tokens: 1000, // optional: prevent overly long responses
    });

    const content = response.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No response generated from Groq');
    }

    return content.trim();
  }
}
