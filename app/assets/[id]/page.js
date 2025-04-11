"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AssetDetail() {
  const params = useParams();
  const router = useRouter();
  const [asset, setAsset] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAssetDetails = async () => {
      try {
        const response = await fetch(`/api/assets/${params.id}`);

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Asset not found");
          }
          throw new Error("Failed to fetch asset details");
        }

        const data = await response.json();
        setAsset(data.asset);
        setTransactions(data.transactions || []);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    if (params.id) {
      fetchAssetDetails();
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl font-semibold text-blue-600">
          Loading asset details...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 p-4 rounded-md border border-red-200">
        <p className="text-red-700">Error: {error}</p>
        <button
          onClick={() => router.push("/")}
          className="mt-4 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded"
        >
          Back to Home
        </button>
      </div>
    );
  }

  if (!asset) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href="/"
        className="inline-block mb-6 text-blue-600 hover:text-blue-800"
      >
        &larr; Back to Assets
      </Link>

      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            <img
              src={asset.image}
              alt={asset.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 md:w-2/3">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-800">{asset.name}</h1>
              <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                {asset.type}
              </span>
            </div>

            <div className="mt-4">
              <p className="text-2xl font-bold text-blue-600">
                {asset.price} {asset.currency}
              </p>
            </div>

            <div className="mt-4">
              <p className="text-gray-700">{asset.description}</p>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Owner</p>
                <p className="font-mono text-gray-800 truncate">
                  {asset.owner}
                </p>
              </div>
              <div>
                <p className="text-gray-600">Created</p>
                <p className="text-gray-800">
                  {new Date(asset.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {transactions.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-4">Transaction History</h2>
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul>
              {transactions.map((tx) => (
                <li
                  key={tx.id}
                  className="border-b border-gray-200 last:border-b-0"
                >
                  <div className="px-6 py-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${
                            tx.type === "Sale"
                              ? "bg-green-100 text-green-800"
                              : tx.type === "Mint"
                              ? "bg-purple-100 text-purple-800"
                              : tx.type === "Transfer"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-yellow-100 text-yellow-800"
                          }`}
                        >
                          {tx.type}
                        </span>
                        <span className="ml-2 font-mono text-sm text-gray-600">
                          {tx.txHash.substring(0, 10)}...
                          {tx.txHash.substring(tx.txHash.length - 8)}
                        </span>
                      </div>
                      <span className="text-gray-600 text-sm">
                        Block #{tx.blockNumber}
                      </span>
                    </div>

                    <div className="mt-2 flex justify-between">
                      <div className="text-sm">
                        <span className="text-gray-500">From: </span>
                        <span className="font-mono">
                          {tx.from.substring(0, 6)}...
                          {tx.from.substring(tx.from.length - 4)}
                        </span>
                        <span className="mx-2 text-gray-400">→</span>
                        <span className="text-gray-500">To: </span>
                        <span className="font-mono">
                          {tx.to.substring(0, 6)}...
                          {tx.to.substring(tx.to.length - 4)}
                        </span>
                      </div>
                      <div className="text-sm">
                        {tx.price > 0 ? (
                          <span className="font-medium text-blue-600">
                            {tx.price} {tx.currency}
                          </span>
                        ) : (
                          <span className="text-gray-500">No value</span>
                        )}
                      </div>
                    </div>

                    <div className="mt-1 text-xs text-gray-500">
                      {new Date(tx.timestamp).toLocaleString()}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
