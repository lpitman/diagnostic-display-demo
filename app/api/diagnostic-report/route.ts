import { NextResponse } from 'next/server';
import { getDiagnosticReport } from '../../libs/fetch-report';

export async function GET() {
  try {
    const report = await getDiagnosticReport();
    return NextResponse.json(report);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'An unknown error occurred.' },
      { status: 500 }
    );
  }
}