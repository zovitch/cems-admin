# CEMS Admin Project Documentation

## Table of Contents

- [Project Overview](#project-overview)
- [System Architecture](#system-architecture)
- [Installation and Setup](#installation-and-setup)
- [Project Structure](#project-structure)
- [Key Features](#key-features)
- [File Upload System](#file-upload-system-not-fully-functional)
- [Internationalization](#internationalization)
- [Data Providers and API Integration](#data-providers-and-api-integration)
- [Deployment](#deployment)
- [Authentication](#authentication)
- [User Management](#user-management)
- [Common Issues and Troubleshooting](#common-issues-and-troubleshooting)
- [Future Enhancements](#future-enhancements)

## Project Overview

CEMS Admin is a web-based application for managing machines, fixtures, and related data. The system provides a comprehensive solution for tracking machine repairs, fixture requests, and building maintenance.

### Technologies Used:

- **Backend**: LoopBack 4, MongoDB
- **Frontend**: React-Admin (includes Material-UI, Vite)
- **Deployment**: NGINX (frontend), PM2 (backend)

## System Architecture

The application follows a client-server architecture:

### Frontend (`frontend-new/`)

- Built with React-Admin and Vite
- Communicates with the backend via REST API
- Internationalization support (English, French, Chinese)

### Backend (`backend/`):

- LoopBack 4 REST API
- MongoDB database
- JWT authentication
- File upload capabilities (not fully functional)

## Installation and Setup

### Prerequisites

- Node.js (v16 or higher)
- MongoDB
- PM2 (for production backend)
- NGINX (for production frontend)

### Development Setup:

**Backend Setup:**

```bash
cd backend
npm install
npm start
```

**Frontend Setup:**

```bash
cd frontend-new
npm install
npm run dev
```

### Environment Configuration:

Create a `.env` file in `frontend-new` with:

```
VITE_APP_API_URL=http://localhost:3000
```

For production, replace `localhost` with the production server IP address. In Citel, it is currently:

```
VITE_APP_API_URL=http://192.168.1.211:3000
```

## Project Structure

### Backend Structure (`backend/`):

All the backend is generated with the LoopBack CLI using commands like `lb4 model`, `lb4 repository` and `lb4 controller`. By following [this tutorial](https://www.appsmith.com/blog/building-an-admin-dashboard-with-react-admin) and adapting it to our needs, we can easily create the backend without too much coding.

- `src/models/`: Data models
- `src/datasources/`: Data sources (MongoDB)
- `src/repositories/`: Repositories for data access
- `src/controllers/`: Controllers for handling API requests
- `src/application.ts/`: Main application configuration

Some custom code has been added to controllers, models and repositories, mainly to create automatic sequencing numbers. You can find more details in the source files.

### Backend Specific Files:

#### `src/datasources/mongo.datasource.ts`:

This file is excluded with .gitignore, so you can refer to the example file and create your own file with the same name and content.

Note that there are 3 "urls":

- `ccshUrl`: Previously hosted on MongoDB Atlas, now hosted on the local server. Used for data related to CCSH.
- `reimsUrl`: Same as ccsh, but for data related to Reims.
- `testUrl`: Same as ccsh, but for test data when MongoDB Atlas was used.

On the local server, this file now contains:

```javascript
const localUrl = 'mongodb://localhost:27017/cems-ccsh'
```

This is the URL of the local MongoDB server, and it is used for all the data related to CEMS. MongoDB Atlas is not used anymore.

#### `src/models/fieldi18n.model.ts` and `src/models/ftimestamp-hours.model.ts`:

Unlike other models that are declared as Entities, these ones are Models.

#### `src/models/profile.model.ts`:

This file contains 3 booleans: `isAdmin`, `isEngineer` and `isMethods`, that are used to set the user role in the frontend.

#### `src/repositories/fixture.repository.ts`:

This file contains the custom code to create the fixture number. It is a sequence number that is created automatically when a new fixture is created. The first 2 digits are the current year and the next 3 digits are the sequence number. For example, the first fixture created in 2025 will be 25001, the second one will be 25002, and so on.

> **Note**: The R3 numbering should have been handled the same way, but at the time of creation, there was no LoopBack as backend, and the R3 number was created in the frontend. This is not best practice, but it hasn't been changed yet. The R3 number is created in the frontend and not in the backend.

### Frontend Structure (`frontend-new/`):

- `src/components/`: React components organized by entity
- `src/layout/`: Shared layout components
- `src/locales/`: Internationalization files (en, fr, cn)
- `src/App.jsx`: Main application component and routing
- `src/Auth.jsx`: Authentication component

## Key Features

### User Management

- Authentication with JWT
- User roles: Admin, Engineer, Methods, Regular User
- Access control based on permissions

### Machine Management

- Create, view, edit, and delete machines
- Associate machines with locations, categories, and manufacturers
- Track machine repairs
- Calculate machine downtime

### Fixture Management

- Create and track fixture requests
- Status tracking with timeline
- File attachments
- Comments system

### Repair Management (R3)

- Create and track repair requests
- Associate repairs with machines
- Track repair status and duration
- Export repair data

### Building Management

- Create and track building maintenance requests
- Status tracking
- Export building data

## File Upload System (Not Fully Functional)

The application supports file uploads for equipment pictures:

### Backend Configuration:

File uploads are handled in `backend/src/controllers/file-upload.controller.ts`
Files are stored in pictures directory on local server

### Frontend Implementation:

Images are displayed in machine details
Upload not fully functional

## Internationalization

The application supports three languages:

- English (`frontend-new/src/locales/en.jsx`)
- French (`frontend-new/src/locales/fr.jsx`)
- Chinese (`frontend-new/src/locales/cn.jsx`)

## Data Providers and API Integration

The frontend communicates with the backend through the DataProvider which handles:

- CRUD operations
- Custom endpoints
- Authentication

## Deployment

### Production Deployment Scripts:

1. **Full Deployment**: `deploy.sh`

   - Deploys both frontend and backend
   - Updates NGINX configuration
   - Restarts PM2 processes

2. **Frontend-only Deployment**: `ra_frontendonly.sh`
   - Only updates the frontend build
   - Copies to NGINX served directory

### NGINX Configuration:

The NGINX configuration serves the frontend and provides access to static files:

On the server, the NGINX can be configured with the following file:

```nginx
# Default server configuration
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    root /var/www/html;
    # Add index.php to the list if you are using PHP
    index index.html index.htm index.nginx-debian.html;
    server_name 192.168.1.211;

    location / {
        # First attempt to serve request as file, then
        # as directory, then fall back to displaying a 404.
        try_files $uri $uri/ =404;
    }

    location /equipment_pictures/ {
        alias /var/www/html/equipment_pictures/;
        autoindex on;
        try_files $uri $uri/ =404;
    }

    location /mk-followup/ {
        proxy_pass http://localhost:8080/;  # Forward requests to the second server
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # Optional: Rewrite if the second server doesn't expect "/mk-followup/" in the path
        rewrite ^/mk-followup/(.*) /$1 break;
    }
}
```

> **Note**: The second location for mk-followup is needed because we are running 2 static servers on the same server. mk_followup is another project that is running on port 8080, so we need to add this location to the NGINX configuration to be able to access the mk-followup project.

### PM2 Configuration:

The backend is managed by PM2 using an ecosystem configuration:

```javascript
module.exports = {
  apps: [
    {
      name: 'cems-ccsh-backend',
      script: 'cems-admin/backend/dist/index.js',
      instances: 1,
      autorestart: true,
      watch: false,
    },
    {
      name: 'json-server',
      script: 'node', // Tell PM2 to use Node.js to run the file
      args: 'server.js', // Specify the server.js file
      cwd: '/home/gcb/MK_FollowUp', // Set the working directory where server.js is located
      instances: 1,
      autorestart: true,
      watch: false,
    },
  ],
}
```

> **Note**: The second server for the backend is a simple json-server, that is used for the mk-followup project mentioned above. This is not part of the CEMS project but is running on the same server, so we need to add this server to the PM2 configuration to be able to manage it with PM2.

## MONGODB database

it used to be hosted on MongDB Atlas, but now hosted on same server as the rest 192.168.1.211 to make sure it's running you can try: `sudo systemctl status mongod`
if it's running it should be written something like: `Active: active (running) since ...`
to start it, run `sudo systemctl start mongod`

### to backup a database

use the shell script at the ~ folder, the data are saved in the `/data/` folder
make sure that the backup are properly working (it should be populated with .json files)

### to restore a database in case of failure

all backup are stored in `/data/backup...`

Exemple, if the 27 April 2025 is the last valid backup

1. Stop MongoDB (just to be safe)
   `sudo systemctl stop mongod`

2. Move corrupted data out of the way
   `sudo mv /var/lib/mongodb /var/lib/mongodb_corrupt_$(date +%Y%m%d)`
   `sudo mkdir /var/lib/mongodb`
   `sudo chown -R mongodb:mongodb /var/lib/mongodb`

3. Start MongoDB with a clean slate
   `sudo systemctl start mongod`
   Now verify it’s running:
   `sudo systemctl status mongod`
   You should see “active (running)”.
4. Now run the restore
   `mongorestore --db cems-ccsh /data/backup_mongodb_cems-ccsh/20250427_020001/cems-ccsh/`
   If successful, you’ll see progress like:
   restoring collection cems-ccsh.User from ...
   restoring collection cems-ccsh.UserCredentials from ...

## Authentication

The system uses JWT authentication:

- Login functionality in `Auth.jsx`
- Backend authentication in `user.controller.ts`
- Permissions are stored in local storage

## User Management

### Adding a User

To add a user, you need to create a new user in the database.
You can do this by using the `User` model in the backend. Here is an example of how to create a new user:

1. Open the LoopBack explorer at this address: `http://<IP>:3000/explorer`
2. Look for the User Controller
3. Open the POST method called "signup"
4. Add the user with the following object:

```json
{
  "email": "string",
  "password": "string"
}
```

5. Click on the "Try it out" button and then "Execute"
6. The response should be a 200 OK with the user id and the token

> **Note**: In CCSH, by default we use the citelsh.com email address and the password is set to 12345678 for regular users and 12341234 for methods and maintenance team.

Then the user credentials need to be associated with a profile in the frontend.

The access privileges are set in the frontend, so you need to set the user role in the frontend.

## Common Issues and Troubleshooting

### File Upload Issues:

- Ensure the upload directory has write permissions
- Check for proper configuration in application.ts

### Form Submission Issues:

- Some fields might cast a string instead of a number, so you need to check the type of the field in the form and in the model.

## Future Enhancements

- Improve picture upload functionality
- Implement QR code for auto-creation of requests
- Add nested filters for related R3s by location/category

```

```
