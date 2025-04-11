# Mini DApp Dashboard

A full-stack web application that displays and interacts with mock blockchain data, featuring a frontend built with Next.js and a backend API integrated with the frontend.

## Features

- 🏠 **Homepage:** Displays a list of NFT assets with essential details
- 🖼️ **Asset Details:** View comprehensive information about a single asset and its transaction history
- ➕ **Create New Assets:** Form to add new NFT assets to the collection
- 🔄 **RESTful API:** Backend endpoints to fetch and create assets

## Tech Stack

- **Frontend:** Next.js with App Router, React.js, Tailwind CSS
- **Backend:** Next.js API Routes (Node.js/Express-style)
- **Database:** JSON file as mock database
- **Styling:** Tailwind CSS for responsive design

## Project Setup Instructions

### Prerequisites

- Node.js (v16 or above)
- npm or yarn

### Installation

1. Clone the repository:

   ```
   git clone https://github.com/your-username/mini-dapp-dashboard.git
   cd mini-dapp-dashboard
   ```

2. Install dependencies:

   ```
   npm install
   ```

3. Run the development server:

   ```
   npm run dev
   ```

4. Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

## API Endpoints

The application provides the following API endpoints:

- `GET /api/assets` - Get all NFT assets
- `GET /api/assets/:id` - Get a specific NFT asset by ID and its related transactions
- `POST /api/assets` - Create a new NFT asset

## Screenshots

![Homepage](/screenshots/homepage.png)
_Homepage displaying the list of NFT assets_

![Asset Details](/screenshots/asset-details.png)
_Detailed view of a single NFT with transaction history_

![Create Asset](/screenshots/create-asset.png)
_Form to add a new NFT asset_

## What I Learned

During this project, I gained experience in:

- Building a full-stack application with Next.js App Router
- Implementing RESTful APIs using Next.js API Routes
- Creating a responsive user interface with Tailwind CSS
- Working with mock blockchain data and understanding NFT asset structures
- Implementing client-side form validation and API integration

## Future Improvements

Given more time, I would enhance the project by:

- Adding authentication and user profiles
- Implementing real blockchain interaction using Web3.js or Ethers.js
- Adding search and filtering functionality for assets
- Creating more advanced transaction visualization
- Implementing a real database like MongoDB or PostgreSQL
- Adding unit and integration tests

## Deployment

The application can be easily deployed to platforms like Vercel, Netlify, or Render with minimal configuration.
