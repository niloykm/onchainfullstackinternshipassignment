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

// A function to write data to our JSON file
function writeData(data) {
  try {
    const filePath = path.join(process.cwd(), "app/api/data.json");
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Error writing to data file:", error);
    throw new Error("Could not write to data file");
  }
}

// Controller function to get all assets
export async function getAllAssets() {
  try {
    const data = getData();
    return {
      success: true,
      assets: data.assets,
      status: 200,
    };
  } catch (error) {
    console.error("Error fetching assets:", error);
    return {
      success: false,
      error: "Failed to fetch assets",
      status: 500,
    };
  }
}

// Controller function to create a new asset
export async function createAsset(assetData) {
  try {
    // Check if required fields are present
    if (!assetData.name || !assetData.type || !assetData.price) {
      return {
        success: false,
        error: "Missing required fields: name, type, and price are required",
        status: 400,
      };
    }

    const data = getData();

    // Generating a simple ID by adding 1 to the highest current ID
    const newId = String(
      Math.max(...data.assets.map((asset) => parseInt(asset.id))) + 1
    );

    // Create a random address for the owner if not provided
    let randomOwner = "0x";
    for (let i = 0; i < 40; i++) {
      randomOwner += Math.floor(Math.random() * 16).toString(16);
    }

    // Create the new asset object
    const newAsset = {
      id: newId,
      name: assetData.name,
      type: assetData.type || "NFT",
      image:
        assetData.image ||
        `https://placehold.co/200x200/2c3e50/FFFFFF?text=NFT+${newId}`,
      price: assetData.price,
      currency: assetData.currency || "ETH",
      owner: assetData.owner || randomOwner,
      description:
        assetData.description || `A new ${assetData.type || "NFT"} asset`,
      createdAt: new Date().toISOString(),
    };

    // Add the new asset to our data
    data.assets.push(newAsset);

    // Save the updated data back to the file
    writeData(data);

    return {
      success: true,
      asset: newAsset,
      status: 201,
    };
  } catch (error) {
    console.error("Error creating asset:", error);
    return {
      success: false,
      error: "Failed to create asset",
      status: 500,
    };
  }
}
