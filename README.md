# AI Intake Agent Manager for OpenMic API

This project is a full-stack application built with Next.js that serves as a dashboard to manage and interact with domain-specific AI intake agents powered by the OpenMic API. It provides a complete solution for creating, reading, updating, and deleting bots, as well as for logging and viewing their call histories. The application demonstrates a clear integration with pre-call, in-call (custom function), and post-call webhooks for dynamic call handling and data retrieval.

## ✨ Features

-   **Full Bot Management (CRUD)**: Create, list, update, and delete AI bots directly from the user interface.
-   **Call History Logging**: Automatically logs transcripts and summaries of every call handled by your bots.
-   **Live Webhook Integration**:
    -   **Pre-call**: Fetches initial user data before a call starts to provide context to the agent.
    -   **In-call**: Allows the agent to use a custom function to look up specific information (e.g., a case ID) during a live conversation.
    -   **Post-call**: Receives the complete call details after it ends and saves them to a log.
-   **Secure API Handling**: All interactions with the OpenMic API are handled securely through backend API routes, ensuring your secret API key is never exposed to the client.
-   **Modern UI**: A clean and responsive user interface built with React.

## Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/) (with App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: CSS Modules
-   **API**: OpenMic API

## Project Setup and Installation

Follow these steps to get the project running on your local machine.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <your-project-directory>
```

### 2. Install Dependencies

Install all the required packages using npm.

```bash
npm install
```

### 3. Set Up Environment Variables

Create a file named `.env.local` in the root of your project. This file will hold your secret API key.

```bash
OPENMIC_API_KEY=your_actual_api_key_here
```

You can get your API key from the [OpenMic Dashboard](https://openmic.ai/dashboard).

### 4. Run the Development Server

Start the Next.js development server.

```bash
npm run dev
```

The application should now be running at [http://localhost:3000](http://localhost:3000). You can access the dashboard at [http://localhost:3000/dashboard](http://localhost:3000/dashboard).

## Usage

To test the full functionality of the webhooks, you need to expose your local server to the internet using [ngrok](https://ngrok.com/).

### 1. Start ngrok

In a new terminal window, run the following command to create a public URL that tunnels to your local server.

```bash
ngrok http 3000
```

`ngrok` will provide you with a public `https` URL (e.g., `https://random-string.ngrok-free.app`).

### 2. Configure Your Bot

On your dashboard, create or edit a bot. When you configure its settings (either on your UI or the OpenMic dashboard), use your `ngrok` URLs for the webhook fields:

-   **Pre-call URL**: `https://random-string.ngrok-free.app/api/pre-call`
-   **In-call Function URL**: `https://random-string.ngrok-free.app/api/in-call`
-   **Post-call URL**: `https://random-string.ngrok-free.app/api/post-call`

### 3. Run a Test Call

Go to the [OpenMic Dashboard](https://openmic.ai/dashboard) and use the "Test Call" feature with your configured bot to see the webhooks in action and to generate call logs in your application.