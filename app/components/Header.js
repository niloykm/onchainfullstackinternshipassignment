import Link from "next/link";
import React from "react";

export default function Header() {
  return (
    <header className="bg-blue-900 text-white p-4 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold">DApp Dashboard</h1>
        <nav>
          <ul className="flex space-x-4">
            <li>
              <Link href="/" className="hover:text-blue-300">
                Home
              </Link>
            </li>
            <li>
              <Link href="/create" className="hover:text-blue-300">
                Create Asset
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
