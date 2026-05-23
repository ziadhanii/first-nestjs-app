import { readFile, writeFile } from 'node:fs/promises';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MessagesRepository {
  async findAll() {
    return this.getData();
  }

  async findOne(id: string) {
    const messages = await this.getData();

    return messages[id];
  }

  async create(message: string) {
    const messages = await this.getData();

    const id = Math.floor(Math.random() * 9999).toString();
    messages[id] = { id, content: message };
    await this.writeData(messages);
  }

  async update(id: string, message: string) {
    const messages = await this.getData();
    messages[id] = { id, content: message };
    await this.writeData(messages);
  }

  async remove(id: string) {
    const messages = await this.getData();
    delete messages[id];
    await this.writeData(messages);
  }

  private async getData() {
    return JSON.parse(await readFile('messages.json', 'utf-8'));
  }
  private async writeData(messages: any) {
    await writeFile('messages.json', JSON.stringify(messages));
  }
}
