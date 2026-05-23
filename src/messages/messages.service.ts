import { Injectable } from '@nestjs/common';
import { MessagesRepository } from './messages.repository';

@Injectable()
export class MessagesService {
  constructor(private repo: MessagesRepository) {}

  findAll() {
    return this.repo.findAll();
  }

  findOne(id: string) {
    return this.repo.findOne(id);
  }
  create(content: string) {
    return this.repo.create(content);
  }

  update(id: string, content: string) {
    return this.repo.update(id, content);
  }

  remove(id: string) {
    return this.repo.remove(id);
  }
}
