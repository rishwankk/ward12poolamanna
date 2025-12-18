import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Entry from '@/models/Entry';

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    const entry = await Entry.create(body);
    return NextResponse.json({ success: true, data: entry }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error }, { status: 400 });
  }
}

export async function GET(req: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const search = searchParams.get('search');
    
    // Build query
    const query: any = {};
    if (search) {
        query.$or = [
            { headOfFamilyName: { $regex: search, $options: 'i' } },
            { mobileNumber: { $regex: search, $options: 'i' } }
        ];
    }
    
    // Add additional filters if passed in query params
    const hasPatients = searchParams.get('hasPatients');
    if (hasPatients) query.hasPatients = hasPatients;

    const hasDisabled = searchParams.get('hasDisabled');
    if (hasDisabled) query.hasDisabled = hasDisabled;

    const entries = await Entry.find(query).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: entries });
  } catch (error) {
    return NextResponse.json({ success: false, error: error }, { status: 400 });
  }
}
