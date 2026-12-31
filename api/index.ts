import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import { ValidationPipe } from '@nestjs/common';
import express from 'express';
import { MessagesModule } from '../src/messages/messages.module';

const server = express();
let ready: Promise<void> | null = null;

export default async function handler(req: any, res: any) {
  if (!ready) {
    ready = (async () => {
      const app = await NestFactory.create(MessagesModule, new ExpressAdapter(server));
      app.useGlobalPipes(new ValidationPipe());
      await app.init();
    })();
  }
  await ready;
  server(req, res);
}
