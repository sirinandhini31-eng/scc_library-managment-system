
<div align="center">

# 📚 Lumen Library
### A Simple & Elegant Library Management System

A browser-based library management application designed to make book discovery, issuing, availability tracking and returns easier.

<br/>

![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Project_Completed-success?style=for-the-badge)

</div>

---

## ✨ Overview

**Lumen Library** is a front-end Library Management System that provides an interactive interface for managing books and tracking library activities.

The application allows users to browse a book catalogue, search for books, check availability, issue books to members, manage returns and calculate late-return fines.

It is designed with a clean interface, responsive layout and interactive functionality to provide a smooth user experience.

## 🚀 Features

- 🏠 **Dashboard:** Displays library statistics, including total titles, available copies, issued books and overdue books.
- 🔍 **Book Search:** Search books using their title, author or book ID.
- 🏷️ **Book Filters:** Filter books by all, available and issued-out categories.
- 📖 **Book Availability:** Check book availability and view copy information.
- 📤 **Book Issuing:** Issue books by entering a member name and selecting a loan period.
- 📥 **Book Returns:** Return previously issued books through a confirmation interface.
- 💰 **Fine Calculation:** Automatically calculates late-return fines at ₹5 per day.
- 📋 **Return History:** Displays returned book details, member names, late days and fines.
- 🔔 **Notifications:** Provides interactive messages for user actions.
- 📱 **Responsive Design:** Supports different screen sizes.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality and interactions |
| Google Fonts | Typography |

### 🎨 Design Highlights

- Clean and minimal interface
- Warm colour palette
- Responsive navigation
- Interactive book cards
- Modal-based issue and return forms
- Custom dashboard statistics

## 📚 Book Management

The application includes a sample catalogue of 10 book titles.

Each book contains:
- Book ID
- Title
- Author
- Available copies
- Total copies

Users can search and filter the catalogue and issue books when copies are available.

## 💰 Fine Calculation

The application calculates fines based on the number of days a book is returned after its due date.

**Fine Rate: ₹5 per day**

Formula:

`Fine = Number of Late Days × ₹5`

For example:

If a book is returned 3 days late:

`Fine = 3 × ₹5 = ₹15`

## 📂 Project Structure

```text
Lumen-Library/
│
├── index.html
├── styles.css
├── script.js
│
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

### 2. Navigate to the project folder

```bash
cd YOUR_REPOSITORY
```

### 3. Open the application

Open `index.html` in your web browser.

You can also use the Live Server extension in Visual Studio Code.

## 🖥️ Application Sections

| Section | Description |
|---|---|
| Home | Dashboard and featured books |
| Search Books | Search and filter the catalogue |
| Availability | Check available book copies |
| Return & Fine | Manage returns and calculate fines |

## ⚠️ Current Limitations

- Uses sample book and member data.
- Does not currently include a backend database.
- Data changes are maintained in JavaScript during the active session.
- User authentication and multi-user access are not implemented.

## 🔮 Future Improvements

- Database integration for persistent storage.
- User authentication and member accounts.
- Admin dashboard for managing books.
- Add, edit and delete book functionality.
- Borrowing history for individual members.
- Backend API integration.

## 👩‍💻 Developer

**V. Siri Nandhini**

B.Tech Computer Science Student | Aspiring Software Developer

Interested in software development, web technologies and problem solving.

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/YOUR_GITHUB_USERNAME)

---

<div align="center">

### 📚 Lumen Library

**Making Library Management Simpler, One Book at a Time.**

⭐ If you find this project interesting, consider giving it a star!

</div>
