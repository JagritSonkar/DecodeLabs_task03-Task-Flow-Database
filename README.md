# TaskFlow Database Manager

TaskFlow Database Manager is a Node.js and MongoDB project designed to demonstrate database integration and CRUD operations.

## Features

* MongoDB Database Connection
* Mongoose Schema
* Create Tasks
* Read Tasks
* Update Tasks
* Delete Tasks
* Input Validation
* Error Handling

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose

## Folder Structure

```
TaskFlow-Database/
│
├── server.js
├── config/
├── models/
├── routes/
├── controllers/
├── .env
├── package.json
└── README.md
```

## API Endpoints

### Get All Tasks

```
GET /tasks
```

### Get Task By ID

```
GET /tasks/:id
```

### Create Task

```
POST /tasks
```

### Update Task

```
PUT /tasks/:id
```

### Delete Task

```
DELETE /tasks/:id
```

## Installation

```bash
npm install
npm start
```

## Database

MongoDB is used to store task information permanently using Mongoose models.

## Author

Developed as part of DecodeLabs Full Stack Internship.

Batch: 2026
