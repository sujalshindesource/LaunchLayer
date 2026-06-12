// This is a Next.js App Router API Route.
// It runs SERVER-SIDE ONLY — the user's browser never sees this code.
// When the contact form POSTs to /api/enquiry, this function runs on the server.

import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

// Define the shape of one enquiry record
export interface Enquiry {
  id: string;          // unique ID: timestamp + random suffix
  name: string;
  email: string;
  message: string;
  submittedAt: string; // ISO date string e.g. "2025-06-12T10:30:00.000Z"
  status: "new" | "in_review" | "responded";
}

// Where we store the JSON file — in /data/ folder at project root.
// path.join(process.cwd(), ...) always resolves to the project root,
// regardless of where Node.js was started from.
const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "enquiries.json");

// Helper: read existing enquiries from the JSON file.
// If the file doesn't exist yet, return an empty array.
async function readEnquiries(): Promise<Enquiry[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Enquiry[];
  } catch {
    // File doesn't exist yet — that's fine, we'll create it on first submission
    return [];
  }
}

// Helper: write the full enquiries array back to disk as pretty JSON.
async function writeEnquiries(enquiries: Enquiry[]): Promise<void> {
  // Make sure /data/ folder exists (creates it if not)
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(enquiries, null, 2), "utf-8");
}

// POST /api/enquiry  — called by the contact form on submit
export async function POST(req: NextRequest) {
  try {
    // Parse the JSON body sent by the browser
    const body = await req.json();
    const { name, email, message } = body;

    // Basic server-side validation (never trust client-side validation alone)
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { success: false, error: "All fields are required." },
        { status: 400 }
      );
    }

    // Build the new enquiry record
    const newEnquiry: Enquiry = {
      // ID = current Unix timestamp + 4 random hex chars = practically unique
      id: `enq_${Date.now()}_${Math.random().toString(16).slice(2, 6)}`,
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString(),
      status: "new",
    };

    // Read existing data, append new record, write back
    const existing = await readEnquiries();
    existing.push(newEnquiry);
    await writeEnquiries(existing);

    // Return the saved enquiry so the frontend can confirm the details
    return NextResponse.json({ success: true, enquiry: newEnquiry });

  } catch (err) {
    console.error("[enquiry API] Error:", err);
    return NextResponse.json(
      { success: false, error: "Server error. Please try again." },
      { status: 500 }
    );
  }
}

// GET /api/enquiry  — lets you view all enquiries (protect this in production!)
export async function GET() {
  const enquiries = await readEnquiries();
  return NextResponse.json({ enquiries });
}