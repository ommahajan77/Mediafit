# 🎬 MEDIAFIT

**MEDIAFIT** is a modern media optimization platform that helps you **resize, compress, and optimize images and videos** for different platforms and use cases.

Whether you need the perfect **WhatsApp DP, Instagram profile picture, social-media dimensions, or a smaller video file**, MEDIAFIT makes media optimization simple and fast.

## ✨ Features

* 🎥 **Video Compression** — Reduce video file size while maintaining quality.
* 🖼️ **Image Resizing** — Resize images to the exact dimensions you need.
* 👤 **WhatsApp DP** — Optimize images for WhatsApp profile pictures.
* 📸 **Instagram Profile** — Prepare images for Instagram profile pictures.
* 📐 **Custom Dimensions** — Resize media using custom width and height.
* 📦 **File Size Optimization** — Compare original and compressed file sizes.
* 🎞️ **Video Preview** — Preview uploaded videos before downloading.
* ☁️ **Cloud Storage** — Store and manage uploaded media using Cloudinary.
* 🔐 **Authentication** — Secure authentication with Clerk.
* 📊 **Compression Statistics** — View original size, compressed size, and compression percentage.
* 📱 **Responsive UI** — Works across desktop, tablet, and mobile devices.

## 🛠️ Tech Stack

### Frontend

* Next.js
* React
* TypeScript
* Tailwind CSS
* DaisyUI
* Lucide React

### Backend

* Next.js API Routes
* Prisma ORM
* PostgreSQL
* Cloudinary

### Authentication

* Clerk

### Tools

* Git
* GitHub
* VS Code
* Axios

## 🏗️ Architecture

```text
                    ┌─────────────────┐
                    │     MEDIAFIT    │
                    │    Next.js App  │
                    └────────┬────────┘
                             │
              ┌──────────────┴──────────────┐
              │                             │
       ┌──────▼──────┐               ┌──────▼──────┐
       │    Clerk    │               │  Cloudinary │
       │    Auth     │               │ Media Store │
       └─────────────┘               └──────┬──────┘
                                            │
                                     ┌──────▼──────┐
                                     │   Prisma    │
                                     │     ORM     │
                                     └──────┬──────┘
                                            │
                                     ┌──────▼──────┐
                                     │ PostgreSQL  │
                                     │   Database  │
                                     └─────────────┘
```

## 📁 Project Structure

```text
MEDIAFIT/
│
├── app/
│   ├── api/
│   │   ├── video-upload/
│   │   └── videos/
│   │
│   ├── home/
│   ├── video-upload/
│   └── ...
│
├── components/
│   └── VideoCard.tsx
│
├── prisma/
│   └── schema.prisma
│
├── lib/
│   └── ...
│
├── public/
│
├── types/
│   └── ...
│
├── package.json
├── tsconfig.json
└── README.md
```

## 🗄️ Database

MEDIAFIT uses **PostgreSQL** with **Prisma ORM** to manage application data.

The `Video` model stores information such as:

```text
id
title
description
publicId
originalSize
compressedSize
duration
createdAt
updatedAt
```

Prisma migrations keep the database schema synchronized with the application.

## ☁️ Cloudinary

MEDIAFIT uses **Cloudinary** for media storage and media delivery.

It supports transformations such as:

* Image resizing
* Image cropping
* Image optimization
* Video previews
* Video transformations
* Optimized media delivery

## 🔐 Authentication

Authentication is handled using **Clerk**, providing secure user authentication and protected application routes.

## 📊 Compression

MEDIAFIT compares original and compressed file sizes to calculate the compression percentage.

Example:

```text
Original Size      : 20 MB
Compressed Size    : 8 MB
Compression        : 60%
```

## 🎯 Future Improvements

* [ ] Batch image compression
* [ ] Batch video compression
* [ ] More social-media presets
* [ ] YouTube thumbnail resizing
* [ ] LinkedIn profile/banner sizing
* [ ] Twitter/X image presets
* [ ] WebP/AVIF conversion
* [ ] Video format conversion
* [ ] Drag-and-drop uploads
* [ ] Download optimized files as ZIP
* [ ] Media processing history
* [ ] User storage dashboard

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Commit your changes.
5. Push your branch.
6. Open a Pull Request.

## 📄 License

This project is licensed under the **MIT License**.

## 👨‍💻 Author

**Om Mahajan**

Built with ❤️ using Next.js, TypeScript, Prisma, PostgreSQL, Cloudinary, and Clerk.

---

⭐ If you find MEDIAFIT useful, consider giving the repository a star!
