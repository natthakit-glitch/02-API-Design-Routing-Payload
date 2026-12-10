import { BadRequestException } from '@nestjs/common';

export function parsePagination(pageInput: string, limitInput: string) {
  const page = Number(pageInput);
  const limit = Number(limitInput);

  if (pageInput.trim() === '' || !Number.isInteger(page) || page < 1) {
    throw new BadRequestException('page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป');
  }
  if (
    limitInput.trim() === '' ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 50
  ) {
    throw new BadRequestException('limit ต้องเป็นจำนวนเต็มระหว่าง 1 ถึง 50');
  }

  return { page, limit };
}

export function paginate<T>(items: T[], page: number, limit: number) {
  const start = (page - 1) * limit;
  return {
    data: items.slice(start, start + limit),
    meta: {
      page,
      limit,
      total: items.length,
      totalPages: Math.ceil(items.length / limit),
    },
  };
}