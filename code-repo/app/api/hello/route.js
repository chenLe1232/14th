import { NextResponse } from 'next/server';
import { getHelloPayload } from '@/lib/services/helloService';

export async function GET() {
  return NextResponse.json(getHelloPayload());
}
