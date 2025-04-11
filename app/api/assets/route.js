import { NextResponse } from "next/server";
import { createAsset, getAllAssets } from "../controllers/assetController";

// GET handler for all assets
export async function GET() {
  // Call the controller function to get all assets
  const result = await getAllAssets();

  // Return the appropriate response based on success
  if (result.success) {
    return NextResponse.json(
      { assets: result.assets },
      { status: result.status }
    );
  } else {
    return NextResponse.json(
      { error: result.error },
      { status: result.status }
    );
  }
}

// POST handler to create a new asset
export async function POST(request) {
  try {
    // Get the body data from the request
    const bodyData = await request.json();

    // Call the controller function to create an asset
    const result = await createAsset(bodyData);

    // Return the appropriate response based on success
    if (result.success) {
      return NextResponse.json(
        { asset: result.asset },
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
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
