# GovDocShare

GovDocShare is a secure and efficient web application designed to facilitate the sharing of government documents within and across departments. Built with a modern tech stack, it provides a user-friendly interface for uploading, managing, and accessing official documents.

## 🚀 Features

-   **Secure Authentication**: User sign-up and login powered by Firebase Authentication.
-   **Document Management**: Upload, view, and delete documents with associated metadata (title, description, upload date).
-   **Role-Based Access Control**: Differentiate access levels for various users (e.g., administrators, departmental users).
-   **Real-time Updates**: Changes to documents are reflected in real-time for all users.
-   **Search Functionality**: Quickly find documents using a search bar.
-   **Responsive Design**: A clean, intuitive interface that works seamlessly on desktop and mobile devices.

## 🛠️ Tech Stack

-   **Frontend**:
    -   [React](https://reactjs.org/): A JavaScript library for building user interfaces.
    -   [React Router](https://reactrouter.com/): For handling navigation and routing.
    -   [Tailwind CSS](https://tailwindcss.com/): A utility-first CSS framework for rapid UI development.
    -   [Vite](https://vitejs.dev/): A fast build tool for modern web projects.
-   **Backend**:
    -   [Firebase](https://firebase.google.com/): A platform developed by Google for creating mobile and web applications.
        -   **Firebase Authentication**: For user sign-up and sign-in.
        -   **Cloud Firestore**: A NoSQL database for storing document metadata.
        -   **Cloud Storage for Firebase**: For securely storing the actual document files.
        -   **Firebase Hosting**: For deploying the application.

## 💻 Installation and Setup

### Prerequisites

-   [Node.js](https://nodejs.org/) installed on your machine.
-   A Firebase project.
-   A `.env` file with your Firebase configuration.

### Steps

1.  **Clone the repository**:
    ```bash
    git clone [https://github.com/your-username/govdocshare.git](https://github.com/your-username/govdocshare.git)
    cd govdocshare
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Set up Firebase**:
    -   Go to the [Firebase Console](https://console.firebase.google.com/).
    -   Create a new project.
    -   In your project settings, add a new web app.
    -   Copy the Firebase configuration object.
    -   Create a `.env` file in the root of your project and add your configuration variables:

        ```env
        VITE_FIREBASE_API_KEY=your-api-key
        VITE_FIREBASE_AUTH_DOMAIN=your-auth-domain
        VITE_FIREBASE_PROJECT_ID=your-project-id
        VITE_FIREBASE_STORAGE_BUCKET=your-storage-bucket
        VITE_FIREBASE_MESSAGING_SENDER_ID=your-messaging-sender-id
        VITE_FIREBASE_APP_ID=your-app-id
        ```

4.  **Run the application**:
    ```bash
    npm run dev
    ```

    The application will be accessible at `http://localhost:5173`.

## 📂 Project Structure