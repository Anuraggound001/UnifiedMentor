# Hospital Operation Scheduler

A comprehensive web application for efficient scheduling and management of surgical operations and operating theaters in hospital environments.

![Hospital Operation Scheduler](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Firebase](https://img.shields.io/badge/Firebase-v9.15.0-orange.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## 🏥 Overview

The Hospital Operation Scheduler is a modern, responsive web application designed to streamline the complex process of managing surgical operations in healthcare facilities. It provides hospital administrators, doctors, nurses, and other medical staff with powerful tools to:

- **Schedule and manage surgical operations** with real-time updates
- **Monitor operating theater availability and efficiency**
- **Track medical resources and staff assignments**
- **Manage patient information and medical documents**
- **Generate comprehensive reports and analytics**
- **Handle emergency cases with priority scheduling**

## ✨ Key Features

### 🔐 **Authentication & Authorization**
- Secure user authentication with Firebase Auth
- Role-based access control (Admin, Doctor, Nurse, Anesthesiologist)
- Multi-factor authentication support
- Password reset functionality

### 📅 **Operation Scheduling**
- Intuitive scheduling interface with drag-and-drop functionality
- Real-time conflict detection and resolution
- Emergency operation prioritization
- Automated notifications and reminders
- Recurring operation scheduling

### 🏠 **Operating Theater Management**
- Real-time theater status monitoring
- Equipment and resource tracking
- Maintenance scheduling
- Capacity planning and optimization

### 👥 **Resource Management**
- Staff scheduling and availability tracking
- Medical equipment allocation
- Pharmaceutical inventory management
- Supply chain coordination

### 📊 **Analytics & Reporting**
- Comprehensive dashboard with key metrics
- Operational efficiency analysis
- Resource utilization reports
- Performance trend analysis
- Custom report generation

### 📱 **Modern User Experience**
- Responsive design for desktop, tablet, and mobile
- Progressive Web App (PWA) capabilities
- Offline functionality with data synchronization
- Real-time notifications
- Accessibility compliance (WCAG 2.1)

## 🚀 Quick Start (Super Simple)

### A) Run locally (no backend needed)
1. Open a terminal in the project folder.
2. Install and start:
   ```bash
   npm install
   npm run dev
   ```
3. Open `http://localhost:8000` in your browser.
4. Use demo sign-in (any email/password). You can explore UI without Firebase.

### B) Connect real Firebase (optional)
1. In Firebase Console, create a project and a Web App. Copy the config.
2. Open `js/config/firebase.js` and fill `window.firebaseConfig` with your values.
3. Enable in Firebase Console:
   - Authentication → Email/Password
   - Firestore Database
   - Storage
4. (Recommended) Apply `firestore.rules` from project root.
5. Reload the app; Sign In/Register will use Firebase now.

### C) Load demo data
- After login, open browser console and run:
  ```js
  loadDemoData()
  ```
  Use `clearDemoData()` to remove it.

## 🏗️ System Architecture

### Technology Stack

```
Frontend:
├── HTML5 (Semantic markup)
├── CSS3 (Custom properties, Grid, Flexbox)
├── Vanilla JavaScript (ES6+, Modules)
└── Progressive Web App features

Backend Services:
├── Firebase Authentication
├── Cloud Firestore (NoSQL database)
├── Firebase Storage (File uploads)
└── Firebase Hosting (Optional)

Development Tools:
├── Git version control
├── ESLint (Code quality)
├── Prettier (Code formatting)
└── Chrome DevTools
```

### Application Architecture

```
Hospital Operation Scheduler
│
├── 🎨 Presentation Layer
│   ├── Authentication UI (Login/Register)
│   ├── Dashboard (Statistics & Overview)
│   ├── Operation Management
│   ├── Theater Management
│   ├── Resource Management
│   ├── Reports & Analytics
│   └── Admin Panel
│
├── 🔧 Business Logic Layer
│   ├── Authentication Manager
│   ├── Dashboard Manager
│   ├── Operation Scheduler
│   ├── Resource Allocator
│   ├── Notification System
│   └── Report Generator
│
├── 🗄️ Data Access Layer
│   ├── Firebase Auth Integration
│   ├── Firestore Database Operations
│   ├── Storage File Management
│   └── Offline Data Synchronization
│
└── 🛠️ Utility Layer
    ├── Date/Time Utilities
    ├── Form Validation
    ├── Error Handling
    ├── Performance Monitoring
    └── Accessibility Features
```

### Database Schema

```javascript
// Users Collection
users: {
  uid: string,
  email: string,
  firstName: string,
  lastName: string,
  role: 'admin' | 'doctor' | 'nurse' | 'anesthesiologist',
  department: string,
  isActive: boolean,
  createdAt: timestamp,
  updatedAt: timestamp
}

// Operations Collection
operations: {
  id: string,
  patientName: string,
  patientMRN: string,
  procedureName: string,
  scheduledDate: timestamp,
  estimatedDuration: number, // minutes
  priority: 'emergency' | 'urgent' | 'elective' | 'routine',
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled',
  theaterId: string,
  surgeonId: string,
  anesthesiologistId: string,
  nurseIds: array,
  notes: string,
  createdBy: string,
  createdAt: timestamp,
  updatedAt: timestamp
}

// Theaters Collection
theaters: {
  id: string,
  name: string,
  capacity: number,
  equipment: array,
  status: 'available' | 'in-use' | 'maintenance' | 'blocked',
  location: string,
  isActive: boolean
}

// Activity Logs Collection
activity_logs: {
  id: string,
  userId: string,
  userEmail: string,
  action: string,
  details: object,
  timestamp: timestamp,
  ip: string,
  userAgent: string
}
```

## 👤 User Roles & Permissions

### Administrator
- **Full system access**
- Manage all users and roles
- Configure system settings
- View all operations and resources
- Generate comprehensive reports
- System maintenance and monitoring

### Doctor/Surgeon
- **Operation management**
- Schedule and manage own operations
- View assigned patients
- Update operation notes and status
- Access medical documents
- View relevant reports

### Nurse
- **Patient and resource management**
- View assigned operations
- Update operation status
- Manage patient information
- Track medical supplies
- Coordinate with medical team

### Anesthesiologist
- **Anesthesia management**
- View operations requiring anesthesia
- Manage anesthesia records
- Update pre-operative assessments
- Track anesthesia equipment

## 🎨 User Interface Guide

### Dashboard Overview
The main dashboard provides a comprehensive overview of hospital operations:

- **Statistics Cards**: Today's operations, active theaters, available staff, emergency cases
- **Today's Schedule**: Quick preview of scheduled operations
- **Quick Actions**: Emergency scheduling, resource status, theater management
- **Real-time Updates**: Live notifications and status changes

### Operation Scheduling
- **Calendar View**: Monthly, weekly, and daily operation schedules
- **Theater Availability**: Real-time theater status and booking
- **Resource Allocation**: Staff and equipment assignment
- **Conflict Resolution**: Automatic detection of scheduling conflicts
- **Priority Handling**: Emergency operation management

### Mobile Experience
- **Responsive Design**: Optimized for all device sizes
- **Touch-Friendly**: Large buttons and intuitive gestures
- **Offline Capability**: Core functionality available without internet
- **Push Notifications**: Critical updates and reminders

## 🔧 Configuration

### Environment Variables
Create a `.env` file (for development) with:
```
FIREBASE_API_KEY=your_api_key
FIREBASE_AUTH_DOMAIN=your_auth_domain
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_storage_bucket
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

### Customization Options

#### Branding
- Update `index.html` title and meta tags
- Modify CSS custom properties in `styles/main.css`
- Replace logo and favicon files

#### Features
- Enable/disable modules in `js/app.js`
- Customize user roles in `js/components/auth.js`
- Modify notification templates in `js/utils/notifications.js`

#### Appearance
- Update color scheme in CSS custom properties
- Modify layout breakpoints for responsive design
- Customize dashboard widgets and statistics

## 🧪 Testing

### Manual Testing Checklist

#### Authentication
- [ ] User registration with different roles
- [ ] Email/password login
- [ ] Password reset functionality
- [ ] Role-based access control
- [ ] Session management

#### Operation Management
- [ ] Schedule new operations
- [ ] Edit existing operations
- [ ] Cancel operations
- [ ] Handle emergency cases
- [ ] Conflict detection

#### User Interface
- [ ] Responsive design on different devices
- [ ] Accessibility features (keyboard navigation, screen readers)
- [ ] Dark/light theme (if implemented)
- [ ] Cross-browser compatibility

#### Data Management
- [ ] Real-time data synchronization
- [ ] Offline functionality
- [ ] Data validation
- [ ] Error handling

### Automated Testing
```javascript
// Example unit test
function testDateFormatting() {
  const date = new Date('2023-10-27T14:30:00');
  const formatted = DateUtils.formatDate(date, 'DD/MM/YYYY');
  console.assert(formatted === '27/10/2023', 'Date formatting failed');
}

// Example integration test
async function testOperationScheduling() {
  const operation = {
    patientName: 'Test Patient',
    procedureName: 'Test Procedure',
    scheduledDate: new Date(),
    priority: 'elective'
  };
  
  const validation = validateOperationData(operation);
  console.assert(validation.isValid, 'Operation validation failed');
}
```

## 🚀 Deployment

### Firebase Hosting
1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login and initialize**
   ```bash
   firebase login
   firebase init hosting
   ```

3. **Deploy**
   ```bash
   firebase deploy
   ```

### Other Hosting Options

#### GitHub Pages
1. Push code to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select source branch (main/gh-pages)

#### Netlify
1. Connect repository to Netlify
2. Configure build settings
3. Deploy automatically on git push

#### Traditional Web Hosting
1. Upload files via FTP/SFTP
2. Ensure HTTPS is enabled
3. Configure domain and DNS

### Production Checklist
- [ ] Firebase security rules configured
- [ ] Environment variables set
- [ ] HTTPS enabled
- [ ] CDN configured (optional)
- [ ] Error tracking implemented
- [ ] Performance monitoring enabled
- [ ] Backup strategy in place

## 📊 Performance Optimization

### Frontend Optimization
- **Code Splitting**: Load modules on demand
- **Image Optimization**: WebP format, lazy loading
- **Caching Strategy**: Service worker implementation
- **Bundle Size**: Minimize JavaScript and CSS

### Backend Optimization
- **Database Indexing**: Firestore composite indexes
- **Query Optimization**: Limit results, pagination
- **Caching**: Firebase caching, CDN integration
- **Security Rules**: Efficient rule evaluation

### Monitoring
- **Performance Metrics**: Core Web Vitals tracking
- **Error Tracking**: Real-time error monitoring
- **Analytics**: User behavior and system usage
- **Uptime Monitoring**: Service availability tracking

## 🔒 Security

### Authentication Security
- Strong password requirements
- Multi-factor authentication (optional)
- Session timeout configuration
- Brute force protection

### Data Security
- Encrypted data transmission (HTTPS)
- Field-level security in Firestore
- Input validation and sanitization
- XSS and CSRF protection

### Privacy Compliance
- GDPR compliance features
- Data retention policies
- User consent management
- Audit logging

## 🤝 Contributing

We welcome contributions to improve the Hospital Operation Scheduler! Please follow these guidelines:

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Style
- Use consistent indentation (2 spaces)
- Follow naming conventions
- Add comments for complex logic
- Update documentation as needed

### Commit Messages
```
feat: add emergency operation scheduling
fix: resolve calendar display issue
docs: update installation instructions
style: improve button hover states
```

## 📞 Support

### Documentation
- [Firebase Documentation](https://firebase.google.com/docs)
- [Web API Reference](https://developer.mozilla.org/en-US/docs/Web/API)
- [Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

### Getting Help
- Create an issue on GitHub
- Check existing documentation
- Review the troubleshooting guide

### Common Issues

#### Firebase Connection Problems
```javascript
// Check Firebase configuration
console.log('Firebase config:', firebaseConfig);
console.log('Auth state:', auth.currentUser);
```

#### Local Development Issues
- Ensure you're serving files over HTTP/HTTPS
- Check browser console for JavaScript errors
- Verify Firebase project settings

## 📋 Roadmap

### Version 1.1 (Planned)
- [ ] Mobile app (React Native/Flutter)
- [ ] Advanced reporting dashboard
- [ ] Integration with hospital systems (HL7/FHIR)
- [ ] Inventory management module

### Version 1.2 (Future)
- [ ] AI-powered scheduling optimization
- [ ] Telemedicine integration
- [ ] Multi-language support
- [ ] Advanced analytics and ML insights

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Firebase team for excellent backend services
- Medical professionals who provided requirements feedback
- Open source community for inspiration and resources
- Healthcare IT professionals for security guidance

---

## 📞 Contact

**Project Maintainer**: [Your Name]
- Email: your.email@example.com
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)

**Project Repository**: https://github.com/yourusername/hospital-operation-scheduler

---

*Built with ❤️ for healthcare professionals worldwide*
