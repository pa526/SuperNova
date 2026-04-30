# SuperNova: Server-Side Rendered Web Application

## Overview

SuperNova is a server-side rendered (SSR) web application built with Node.js, Express, MongoDB, and EJS. It demonstrates a robust backend architecture with user authentication, session handling, and full CRUD (Create, Read, Update, Delete) operations for managing listings and reviews. The application adheres to the Model-View-Controller (MVC) architectural pattern and RESTful design principles.

## Features

*   **User Authentication**: Secure user registration, login, and session management using Passport.js.
*   **Listings Management**: Create, view, update, and delete listings with associated details.
*   **Review System**: Users can add, edit, and delete reviews for listings.
*   **MVC Architecture**: Clear separation of concerns for maintainable and scalable code.
*   **RESTful API**: Well-defined API endpoints for resource interaction.
*   **Server-Side Rendering**: Enhanced performance and SEO benefits with EJS templates.
*   **Database Integration**: MongoDB for efficient data storage and retrieval.

## Technologies Used

*   **Backend**: Node.js, Express.js
*   **Database**: MongoDB
*   **Templating Engine**: EJS (Embedded JavaScript)
*   **Authentication**: Passport.js
*   **Other**: Mongoose, Session Management

## Getting Started

### Prerequisites

Ensure you have the following installed:

*   Node.js (LTS version recommended)
*   MongoDB
*   Git

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/pa526/SuperNova.git
    cd SuperNova
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Configuration

Create a `.env` file in the root directory and add your environment variables (e.g., MongoDB URI, Session Secret).

```
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_session_secret
PORT=3000
```

### Running the Application

1.  **Start the server:**
    ```bash
    npm start
    ```

Open your browser and navigate to `http://localhost:3000` to view the application.

## Contributing

Contributions are welcome! Please feel free to fork the repository, create a new branch, and submit a pull request. For major changes, please open an issue first to discuss what you would like to change.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details (if applicable).
