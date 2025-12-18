import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Entry from '@/models/Entry';

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await dbConnect();
    const deletedEntry = await Entry.findByIdAndDelete(id);

    if (!deletedEntry) {
      return NextResponse.json({ success: false, error: 'Entry not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: {} });
  } catch (error) {
    return NextResponse.json({ success: false, error: error }, { status: 400 });
  }
}
