import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { PrismaService } from 'src/prisma';
import { DeleteUserOutputDto } from '../dto';

@Injectable()
export class DeleteUserService {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly configService: ConfigService,
  ) {}

  private async getImagePaths(
    supabase: SupabaseClient,
    bucketId: string,
    prefix: string,
    offset = 0,
  ): Promise<string[]> {
    const { data, error } = await supabase.storage.from(bucketId).list(prefix, {
      offset,
      sortBy: { column: 'name', order: 'asc' },
    });

    if (error || !data) {
      throw new ServiceUnavailableException(
        '사진 목록을 불러오지 못했어요. 다시 시도해 주세요.',
      );
    }
    const paths = await Promise.all(
      data.map(async ({ name, id }) => {
        const path = `${prefix}/${name}`;
        const imagePaths = id
          ? [path]
          : await this.getImagePaths(supabase, bucketId, path);
        return imagePaths;
      }),
    );

    const nextPagePaths =
      data.length === 100
        ? await this.getImagePaths(supabase, bucketId, prefix, offset + 100)
        : [];

    const imagePaths = [...paths.flat(), ...nextPagePaths];
    return imagePaths;
  }

  async execute({ userId }: { userId: string }): Promise<DeleteUserOutputDto> {
    const url = this.configService.get<string>('SUPABASE_URL');
    const key = this.configService.get<string>('SUPABASE_SECRET_KEY');
    const bucketId = this.configService.get<string>(
      'SUPABASE_HISTORY_BUCKET_ID',
    );

    if (!url || !key || !bucketId) {
      throw new ServiceUnavailableException(
        '계정 삭제 설정이 필요해요. 관리자에게 문의해 주세요.',
      );
    }

    const supabase = createClient(url, key, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    });

    const { data: authData, error: authError } =
      await supabase.auth.admin.getUserById(userId);

    if (authError || authData.user?.id !== userId) {
      throw new ServiceUnavailableException(
        '계정 삭제 권한을 확인하지 못했어요. 다시 시도해 주세요.',
      );
    }
    const paths = await this.getImagePaths(supabase, bucketId, userId);
    const imagePathPages = Math.ceil(paths.length / 100);
    const imagePathGroups = Array.from(
      { length: imagePathPages },
      (_, index) => {
        const groupStart = index * 100;
        const nextGroupStart = (index + 1) * 100;
        return paths.slice(groupStart, nextGroupStart);
      },
    );

    await imagePathGroups.reduce(async (previousRemove, imagePaths) => {
      await previousRemove;
      const { error } = await supabase.storage
        .from(bucketId)
        .remove(imagePaths);

      if (error) {
        throw new ServiceUnavailableException(
          '사진 삭제에 실패했어요. 다시 시도해 주세요.',
        );
      }
    }, Promise.resolve());

    await this.prismaService.user.deleteMany({
      where: { id: userId },
    });

    const { error } = await supabase.auth.admin.deleteUser(userId);
    if (error) {
      throw new ServiceUnavailableException(
        '앱 데이터는 삭제됐지만 계정 삭제를 완료하지 못했어요. 다시 시도해 주세요.',
      );
    }

    return { success: true };
  }
}
