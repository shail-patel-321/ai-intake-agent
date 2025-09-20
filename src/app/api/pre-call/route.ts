import { NextResponse } from 'next/server';

const mockPatientDatabase = {
  "123-456-789": {
    name: "John Doe",
    lastVisit: "2025-08-15",
    reason: "Annual Check-up",
    allergies: "Peanuts",
  },
  "987-654-321": {
    name: "Jane Smith",
    lastVisit: "2025-09-01",
    reason: "Flu-like symptoms",
    allergies: "None",
  },
};

export async function POST(request: Request) {
  try {
    const requestBody = await request.json();

    const medicalId = requestBody.customer?.medicalId;
    
    console.log(`--- Pre-Call Webhook Received ---`);
    console.log(`Searching for patient with Medical ID: ${medicalId}`);

    const patientData = mockPatientDatabase[medicalId as keyof typeof mockPatientDatabase];

    if (!patientData) {
      console.log("Patient not found.");
      return NextResponse.json({ context: {} });
    }
    
    const responseContext = {
      ...patientData,
      lastCallSummary: "The patient called last week to ask about prescription side effects.",
    };

    console.log("Patient found. Returning context:", responseContext);
    console.log(`---------------------------------`);

    return NextResponse.json({ context: responseContext });

  } catch (error) {
    console.error("Error in pre-call webhook:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" }, 
      { status: 500 }
    );
  }
}