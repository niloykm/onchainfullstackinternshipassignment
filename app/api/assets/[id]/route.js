import { NextResponse } from "next/server";
import { getAssetById } from "../../controllers/assetDetailController";

// GET handler for a single asset by ID
export async function GET(request, { params }) {
  try {
    // Get the ID from the URL parameters
    const { id } = params;

    // Call the controller function to get the asset by ID
    const result = await getAssetById(id);

    // Return the appropriate response based on success
    if (result.success) {
      return NextResponse.json(
        {
          asset: result.asset,
          transactions: result.transactions,
        },
        { status: result.status }
      );
    } else {
      return NextResponse.json(
        { error: result.error },
        { status: result.status }
      );
    }
  } catch (error) {
    // If there's an error processing the request, return a 500 error
    return NextResponse.json(
      { error: "Failed to fetch asset" },
      { status: 500 }
    );
  }
}
