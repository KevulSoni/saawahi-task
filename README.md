
## Featues

* Create and fetch users
* Create and fetch tasks
* Get all tasks of a specific user
* MongoDB relationships using `populate()`

## Installation & Setup

## 1. Clone the repository

git clone https://github.com/KevulSoni/saawahi-task.git
cd (project-folder)


### 2. Install dependencies

npm install


### 3. Setup environment variables

Create a `.env` file in root:
**ADD YOUR MONGODB_URI CONNECTION STRING

PORT=3000
MONGO_URI=mongodb://localhost:27017/SaawahiDB


### 4. Run the server

npm run dev

or

node server.js



## 🌐 API Base URL

http://localhost:3000


## 📌 API Endpoints

### 👤 User APIs

#### ➤ Create User

POST /api/users

**Body:**

```json
{
  "name": "Kevul",
  "email": "kevul@example.com"
}
```


#### ➤ Get All Users

GET /api/users
--------------

### ✅ Task APIs

#### ➤ Create Task

POST /api/tasks


**Body:**

```json
{
  "Id": 1,
  "title": "Task 1",
  "completed": true,
  "userId": "USER_OBJECT_ID"
}
```

---

#### ➤ Get All Tasks

```
GET /api/tasks
```


#### ➤ Get Tasks by User

```
GET /api/users/:id/tasks
```



## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* Nodemon



## 👨‍💻 Author

Kevul Soni
9725371613
