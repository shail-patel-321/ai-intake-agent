import { NextResponse } from 'next/server';

const mockCaseDatabase = {
  "CASE-001": {
    clientName: "Alice Johnson",
    status: "Pending Discovery",
    lastUpdate: "2025-09-18",
    notes: "Client provided new documents. Awaiting review from senior partner.",
  },
  "CASE-002": {
    clientName: "Bob Williams",
    status: "In Negotiation",
    lastUpdate: "2025-09-19",
    notes: "Settlement offer received from opposing counsel. Scheduled a meeting to discuss.",
  },
};

export async function POST(request: Request) {
  try {
    const requestBody = await request.json();

    const { caseId } = requestBody.arguments;

    console.log(`--- In-Call Function Received ---`);
    console.log(`Searching for details for Case ID: ${caseId}`);

    const caseDetails = mockCaseDatabase[caseId as keyof typeof mockCaseDatabase];

    if (!caseDetails) {
      console.log("Case not found.");
      return NextResponse.json({ data: "No details found for that Case ID." });
    }
    
    const responseData = `Okay, I have the details for case ${caseId}. The client is ${caseDetails.clientName}. The current status is '${caseDetails.status}'. The latest note is: ${caseDetails.notes}`;

    console.log("Case found. Returning data:", responseData);
    console.log(`---------------------------------`);

    return NextResponse.json({ data: responseData });

  } catch (error) {
    console.error("Error in in-call function:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}