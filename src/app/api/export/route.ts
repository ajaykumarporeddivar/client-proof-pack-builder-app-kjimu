import { NextResponse } from 'next/server';
import { data } from '../../lib/data';

export async function GET({ params }) {
  const { campaignName } = params;
  const proofPack = data.proofPacks.find((pack) => pack.campaignName === campaignName);

  if (!proofPack) {
    return new NextResponse(null, { status: 404 });
  }

  return new NextResponse(JSON.stringify(proofPack), {
    headers: {
      'Content-Type': 'application/json',
    },
  });
}