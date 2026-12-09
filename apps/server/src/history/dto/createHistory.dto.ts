import { Field, InputType, ObjectType } from '@nestjs/graphql';
import { IsArray, IsString, IsUUID, Matches } from 'class-validator';

@InputType()
export class CreateHistoryInputDto {
  @Field(() => String)
  @IsUUID()
  yoasobiId: string;

  @Field(() => String)
  @IsString()
  @Matches(/\S/, { message: '제목을 입력해주세요.' })
  title: string;

  @Field(() => String)
  @IsString()
  @Matches(/\S/, { message: '산책 메모를 입력해주세요.' })
  note: string;

  @Field(() => [String])
  @IsArray()
  @IsString({ each: true })
  image: string[];
}

@ObjectType()
export class CreateHistoryOutputDto {
  @Field(() => String)
  historyId: string;
}
