# Campus Life - College Management System

A comprehensive college management system built with React, TypeScript, and Supabase. This application provides role-based dashboards for different user types including students, faculty, staff, and administrators.

## 🚀 Features

### ✅ Implemented Features

- **Modern Tech Stack**: React 18, TypeScript, Vite, Tailwind CSS
- **Role-Based Authentication**: Secure login system with different user roles
- **Responsive Design**: Mobile-friendly UI with modern design
- **State Management**: Zustand for global state management
- **Form Validation**: Comprehensive form validation with Yup and react-hook-form
- **Error Handling**: Error boundaries and comprehensive error handling
- **Real-time Notifications**: Notification system with Zustand store
- **Testing Setup**: Vitest and React Testing Library configured
- **Type Safety**: Full TypeScript coverage with proper interfaces

### 🎯 User Roles

1. **Admin**: Complete system management, user management, analytics
2. **Student**: Attendance tracking, marks, assignments, fees, timetable
3. **Faculty**: Student management, attendance marking, assignment management
4. **Worker**: Basic worker dashboard and task management
5. **Staff Manager**: Faculty management and leave approvals
6. **Worker Manager**: Worker management and performance tracking
7. **Event Manager**: Event management and coordination

## 🛠️ Tech Stack

### Frontend
- **React 18.3.1** - Modern React with hooks
- **TypeScript 5.5.3** - Type safety and better development experience
- **Vite 5.4.2** - Fast build tool and development server
- **Tailwind CSS 3.4.1** - Utility-first CSS framework
- **Zustand 4.4.7** - Lightweight state management
- **React Hook Form 7.48.2** - Form management
- **Yup 1.3.3** - Schema validation
- **Lucide React 0.344.0** - Modern icon library
- **React Hot Toast 2.4.1** - Toast notifications
- **Recharts 2.8.0** - Charts and analytics

### Backend & Database
- **Supabase 2.57.4** - Backend-as-a-Service
- **PostgreSQL** - Database (via Supabase)

### Development Tools
- **ESLint 9.9.1** - Code linting
- **Vitest 0.34.6** - Testing framework
- **React Testing Library** - Component testing
- **TypeScript ESLint** - TypeScript-specific linting

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm/yarn
- Supabase account (free tier available)

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Campus_Life
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your project URL and anon key
   - Run the SQL schema from `supabase-schema.sql` in your Supabase SQL editor

4. **Environment Configuration**
   ```bash
   cp env.example .env
   ```
   
   Update `.env` with your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your-supabase-url
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Run tests**
   ```bash
   npm test
   ```

## 🗄️ Database Schema

The application uses the following main tables:

- **users** - User accounts and authentication
- **students** - Student-specific information
- **faculty** - Faculty member information
- **workers** - Staff/worker information
- **attendance** - Attendance records
- **marks** - Academic marks and grades
- **assignments** - Assignment management
- **assignment_submissions** - Student submissions
- **fees** - Fee management
- **announcements** - College announcements
- **notifications** - User notifications

## 🔐 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@campus.edu | admin123 |
| Student | student@campus.edu | student123 |
| Faculty | faculty@campus.edu | faculty123 |
| Worker | worker@campus.edu | worker123 |
| Staff Manager | staffmgr@campus.edu | staff123 |
| Worker Manager | workermgr@campus.edu | workermgr123 |
| Event Manager | eventmgr@campus.edu | event123 |

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── dashboards/     # Role-specific dashboards
│   ├── shared/         # Reusable components
│   └── __tests__/      # Component tests
├── context/            # React context providers
├── hooks/              # Custom React hooks
├── lib/                # Utility libraries and configurations
├── services/           # API service layer
├── store/              # Zustand stores
├── types/              # TypeScript type definitions
└── test/               # Test setup files
```

## 🧪 Testing

The project includes comprehensive testing setup:

```bash
# Run all tests
npm test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy

### Deploy to Netlify
1. Build the project: `npm run build`
2. Deploy the `dist` folder to Netlify
3. Set environment variables in Netlify dashboard

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking
- `npm test` - Run tests
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🔮 Future Enhancements

- [ ] Real-time chat system
- [ ] Advanced analytics and reporting
- [ ] Mobile app development
- [ ] Integration with external services
- [ ] Advanced security features
- [ ] Multi-language support
- [ ] Dark mode implementation
- [ ] Advanced notification system

---

**Built with ❤️ for educational institutions worldwide**
