import { ApiProperty } from '@nestjs/swagger';
import { IsString, Length } from 'class-validator';

export class CreateMessageDto {
  @ApiProperty({ example: 'Hello from Swagger', description: 'The message text' })
  @IsString()
  @Length(1, 500)
  content: string;
}
