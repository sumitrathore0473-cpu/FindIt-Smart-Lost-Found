

\# FINDIT – SMART LOST \& FOUND MATCHER



\## 1. Project Title

FindIt – Smart Lost \& Found Matcher



\## 2. Abstract

FindIt is a web-based Lost and Found Management System developed to help people report lost and found items easily. The system allows users to register, log in, report lost items, and submit details of found items.



The application uses a smart matching algorithm to compare lost and found item information, including item name, category, description, location, and date. It displays possible matches with a match score to help users identify their belongings.



The main purpose of this project is to make the lost and found process easier, faster, and more organized.



\## 3. Introduction

Losing personal belongings is a common problem in colleges, offices, public places, and other locations. Finding lost belongings can be difficult because there is no proper platform to connect people who have lost items with people who have found them.



FindIt provides a common online platform where users can report lost and found items and search for possible matches.



\## 4. Problem Statement

Traditional lost and found systems depend on manual communication and physical notices. This process takes time and makes it difficult to identify the actual owner of an item.



FindIt aims to solve this problem through a centralized web application with automated matching functionality.



\## 5. Objectives

\- Provide an online platform for lost and found reports.

\- Allow users to register and log in securely.

\- Store item information in MongoDB.

\- Support item image uploads.

\- Compare lost and found item details.

\- Display possible matches with percentage scores.

\- Make the process simple and user-friendly.



\## 6. Existing System

In the existing manual system:

\- Users report lost items verbally or through notices.

\- Information is not stored centrally.

\- Searching for matching items takes time.

\- Communication between people is difficult.



\## 7. Proposed System

The proposed FindIt system provides:

\- Online user registration and login.

\- Lost and found item reporting.

\- Image uploading.

\- Centralized database storage.

\- Smart matching of lost and found items.

\- Match scores and result display.



\## 8. Technologies Used



\### Frontend

\- React.js

\- HTML

\- CSS

\- JavaScript

\- Vite



\### Backend

\- Node.js

\- Express.js



\### Database

\- MongoDB

\- Mongoose



\### Other Technologies

\- JSON Web Token (JWT)

\- bcryptjs

\- Multer

\- React Router DOM

\- Nodemon



\## 9. System Modules



\### 9.1 User Registration

Users can create accounts by providing their name, email, and password.



\### 9.2 User Login

Registered users can log in using their email and password. JWT is used for authentication.



\### 9.3 Lost Item Module

Users can report lost items by entering item name, category, description, location, date, and image.



\### 9.4 Found Item Module

Users can report found items by submitting their details and an optional image.



\### 9.5 Smart Matching Module

The matching module compares lost and found item information using text similarity and date-based comparison. It calculates a match score and displays possible matches.



\### 9.6 Home Module

The home page displays recently reported lost and found items.



\## 10. Database Design



\### User Collection

\- Name

\- Email

\- Password



\### Item Collection

\- Item Name

\- Type (Lost/Found)

\- Category

\- Description

\- Location

\- Date

\- Image

\- Reported By

\- Status



\## 11. System Requirements



\### Hardware Requirements

\- Computer or Laptop

\- Minimum 4 GB RAM

\- Internet connection



\### Software Requirements

\- Windows / Linux

\- Visual Studio Code

\- Node.js

\- MongoDB

\- Modern Web Browser



\## 12. Testing

The following features were tested:

\- User registration

\- User login

\- Lost item reporting

\- Found item reporting

\- Image upload

\- Home page item display

\- Smart matching results



The main application features were tested successfully.



\## 13. Advantages

\- Easy to use.

\- Saves time.

\- Centralized item information.

\- Helps connect lost and found reports.

\- Provides possible matches automatically.



\## 14. Limitations

\- Matching results depend on the information entered by users.

\- Internet connection is required.

\- A match score indicates similarity, not guaranteed ownership.



\## 15. Future Scope

\- Email notifications for possible matches.

\- Real-time messaging between users.

\- Improved matching using machine learning.

\- Location-based search.

\- Mobile application support.

\- Admin dashboard.



\## 16. Conclusion

FindIt – Smart Lost \& Found Matcher is a web-based application designed to simplify the process of reporting and finding lost belongings.



The project combines React.js, Node.js, Express.js, and MongoDB to provide a centralized platform. Its smart matching feature compares item details and displays possible matches with percentage scores.



This project demonstrates how web technologies can be used to solve a common real-world problem efficiently.



\## 17. Project Developed By



Student Name: \[Your Name]



Course: Bachelor of Computer Applications (BCA)



College: \[College Name]



Academic Session: \[Academic Session]



Project Guide: \[Guide Name]



