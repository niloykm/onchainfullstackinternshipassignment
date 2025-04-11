import fs from "fs";
import path from "path";

// A function to read the data from our JSON file
function getData() {
  try {
    const filePath = path.join(process.cwd(), "app/api/data.json");
    const fileData = fs.readFileSync(filePath, "utf8");
    return JSON.parse(fileData);
  } catch (error) {
    console.error("Error reading data file:", error);
    throw new Error("Could not read data file");
  }
}

// Controller function to get an asset by ID
export async function getAssetById(id) {
  try {
    const data = getData();

    // Find the asset with the matching ID
    const asset = data.assets.find((a) => a.id === id);

    // If no asset was found, return an error
    if (!asset) {
      return {
        success: false,
        error: `Asset with ID ${id} not found`,
        status: 404,
      };
    }

    // Find all transactions related to this asset
    const relatedTransactions = data.transactions.filter(
      (tx) => tx.assetId === id
    );

    // Return the asset and its related transactions
    return {
      success: true,
      asset: asset,
      transactions: relatedTransactions,
      status: 200,
    };
  } catch (error) {
    console.error("Error fetching asset:", error);
    return {
      success: false,
      error: "Failed to fetch asset",
      status: 500,
    };
  }
}
