# 📋 Task Keeper - Project & Task Management Dashboard

A modern, professional-grade task management application with a clean, intuitive UI. Fully responsive and built with cutting-edge technologies.

---

## ✨ Overview

Task Keeper is a comprehensive project and task management dashboard that helps teams organize, track, and manage their work efficiently. With a clean, light-themed interface and responsive design, it works seamlessly across all devices.

**Built with:** React 19 • Vite • Redux Toolkit • Tailwind CSS

---

## 🎯 Features

### 📊 Dashboard
- Real-time Statistics - Total projects, tasks, completed, and pending counts
- Performance Metrics - Visual overview of your productivity
- One-Page View - See everything at a glance
- Professional Design - Light, clean, and easy on the eyes

### 📁 Project Management
- Create, read, update, and delete projects
- Search and filter projects by status (All, Active, Completed)
- Progress tracking with visual progress bars
- Status badges (Active, Completed)
- Responsive grid layout

### ✅ Task Management
- Full CRUD operations for tasks
- Filter tasks by status
- Priority levels (High, Medium, Low)
- Task assignment tracking
- Due date management
- Task completion tracking
- Clean table view with all details

### 🎨 User Interface
- Light color theme (soft blues, greens, purples, oranges)
- Fully responsive (Mobile, Tablet, Desktop)
- Easy navigation with sidebar menu
- Smooth transitions and hover effects
- Intuitive modal forms
- Color-coded status and priority badges

---

## 🔑 Key Technologies

| Technology | Purpose |
|-----------|---------|
| **React 19** | UI library |
| **Vite** | Build tool & dev server |
| **Redux Toolkit** | State management |
| **Tailwind CSS** | Utility-first CSS |
| **Lucide React** | Icons |
| **React Router** | Navigation |

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

```bash
npm install --legacy-peer-deps
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173`

### Build

```bash
npm run build
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── common/           # Reusable UI Components
│   ├── dashboard/        # Dashboard Components
│   ├── projects/         # Project Management Components
│   └── tasks/            # Task Management Components
├── pages/                # Page Components
├── store/                # Redux Store
│   ├── slices/          # Project, Task, UI slices
│   └── selectors/       # Redux Selectors
├── hooks/                # Custom Hooks
├── utils/                # Utility Functions
└── constants/            # App Constants
```

---

## 💻 Usage

### Dashboard
- View statistics and metrics at a glance
- See overall productivity summary

### Projects
1. Click "New Project" button
2. Fill in project details
3. Set status (Active/Completed)
4. View progress with task completion
5. Edit or delete projects

### Tasks
1. Click "New Task" button
2. Enter task details and assignee
3. Set priority level
4. Set due date
5. Check off tasks as you complete them
6. Filter by status or priority

### Navigation
- Use sidebar to navigate between sections
- Mobile: Tap hamburger menu to open sidebar
- Click logo to return to Dashboard

---




## 📱 Responsive Design

✅ **Mobile** - Optimized for smartphones (< 640px)
✅ **Tablet** - Perfect for tablets (640px - 1024px)
✅ **Desktop** - Full experience on desktops (1024px+)

---

## 🏗️ Architecture

### State Management
- Redux Toolkit for centralized state
- Local storage persistence
- Selectors for computed state
- Clean separation of concerns

### Component Hierarchy
```
App
├── Layout
│   ├── Navbar
│   ├── Sidebar
│   └── Main Content
│       └── Pages (Dashboard/Projects/Tasks)
```

### Data Flow
```
User Interaction → Component → Redux Action → State Update → Re-render
```

---


