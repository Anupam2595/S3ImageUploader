# **S3 Image Uploader**

A full-stack application demonstrating how to upload and retrieve images from Amazon S3 using Spring Boot and React with the help of Pre-Signed URLs.

### **🚀 Project Overview**

This project demonstrates how to securely upload and retrieve image files directly from Amazon S3 without storing the actual image files on the backend server.

Instead of transferring image data through the Spring Boot backend, the application uses AWS S3 Pre-Signed URLs to allow the React frontend to communicate directly with the S3 bucket.

Spring Boot is responsible for generating the Pre-Signed URLs, while React uses those URLs to upload and retrieve images.

### **🛠️ Tech Stack**

**Frontend**

- React.js
- Vite
- Tailwind CSS
- Axios


**Backend**

- Java
- Spring Boot
- Spring Cloud AWS / AWS SDK

**Cloud Storage**

- Amazon Web Services (AWS)
- Amazon S3
- S3 Pre-Signed URLs

### **✨ Features**

- Upload images directly to AWS S3.
- Retrieve and display images from AWS S3.
- Generate secure, time-limited Pre-Signed URLs.
- No image files are stored on the Spring Boot backend.
- Efficient file transfer between the frontend and AWS S3.
- Separation of frontend, backend, and cloud storage responsibilities.

### **🔄 How It Works**

**1. Image Upload**

- User selects an image from the React application.
- React requests an upload Pre-Signed URL from the Spring Boot backend.
- Spring Boot generates a Pre-Signed URL using AWS credentials.
- React uses the generated URL to upload the image directly to the S3 bucket.
- AWS S3 stores the image.

**2. Image Retrieval**

- React requests an image retrieval URL from the Spring Boot backend.
- Spring Boot generates a Pre-Signed URL for the requested S3 object.
- React uses the URL to retrieve and display the image directly from AWS S3


### **🏗️ Architecture**

             React Frontend
                   |
                   | Request Pre-Signed URL
                   |
                   v
              Spring Boot
                   |
                   | Generate Pre-Signed URL
                   |
                   v
                 AWS S3
                   ^
                   |
                   | Direct Image Upload / Retrieval
                   |
             React Frontend


**Key Concept:** The actual image data never passes through or gets stored on the Spring Boot backend. The backend only generates Pre-Signed URLs, allowing the frontend to communicate directly with Amazon S3.

### **⚙️ Configuration**

Before running the application, configure your AWS credentials and S3 bucket details in the backend configuration.

Make sure you have:

- An AWS account.
- An S3 bucket.
- Appropriate IAM permissions for generating Pre-Signed URLs and accessing S3 objects.
- AWS credentials configured securely.

Never commit AWS access keys or secret keys to GitHub.

### **🎯 Learning Objectives**

This project demonstrates:

- Integration of Spring Boot with AWS S3.
- Working with AWS S3 Pre-Signed URLs.
- Direct file uploads from React to AWS S3.
- Retrieving and displaying cloud-stored images.
- Building a full-stack application using React and Spring Boot.
- Avoiding unnecessary file transfers and storage on the backend server.

### **👨‍💻 Author**
**Anupam**

GitHub: @Anupam2595
