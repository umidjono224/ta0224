# TAKSI Admin Panel

Professional admin dashboard for TAKSI taxi aggregator platform. Built with React, Electron, and modern web technologies.

## Features

- **Real-time Dashboard**: Live metrics for drivers, rides, and earnings
- **Driver Management**: Monitor and manage all active drivers
- **Ride Monitoring**: Track ride status and performance
- **Earnings Analytics**: Detailed revenue and earning reports
- **Advanced Statistics**: Platform analytics and insights
- **System Settings**: Configure platform parameters
- **Responsive Design**: Works on desktop and tablet devices
- **Dark Theme**: Professional dark UI with orange/yellow accent colors
- **Real-time Updates**: Socket.io integration for live data
- **Authentication**: Secure login with JWT tokens

## Tech Stack

- **Frontend Framework**: React 18
- **Styling**: Tailwind CSS 3
- **Routing**: React Router 6
- **State Management**: React Hooks
- **HTTP Client**: Axios
- **Real-time**: Socket.io Client
- **Icons**: Lucide React
- **Desktop**: Electron 27
- **Build**: Vite / React Scripts

## Prerequisites

- Node.js 16+ 
- npm or yarn
- Backend API running on `http://localhost:3001` (configurable)

## Installation

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create `.env` file in the admin directory:

```bash
cp .env.example .env
```

Update the values in `.env`:

```env
REACT_APP_API_BASE_URL=http://localhost:3001/api
REACT_APP_SOCKET_URL=http://localhost:3001
```

## Development

### Start Development Server

```bash
npm run react-start
```

This starts the React development server on `http://localhost:3000`.

### Electron Development

```bash
npm run electron-dev
```

This runs both the React dev server and Electron app simultaneously.

## Build

### Build for Web

```bash
npm run react-build
```

Outputs optimized build to `build/` directory.

### Build Electron App

```bash
npm run electron-build
```

Creates distributable Electron app.

### Build Windows EXE

```bash
npm run build-win
```

Builds Windows installer using NSIS.

## Project Structure

```
admin/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navbar.jsx      # Top navigation bar
│   │   └── Sidebar.jsx     # Left sidebar navigation
│   ├── pages/
│   │   ├── Login.jsx       # Login page
│   │   ├── Dashboard.jsx   # Main dashboard
│   │   ├── Drivers.jsx     # Driver management
│   │   ├── Rides.jsx       # Ride monitoring
│   │   ├── Earnings.jsx    # Earnings reports
│   │   ├── Statistics.jsx  # Platform statistics
│   │   └── Settings.jsx    # Configuration
│   ├── services/
│   │   ├── api.js          # API client
│   │   ├── auth.js         # Authentication
│   │   └── socket.js       # Socket.io client
│   ├── App.jsx
│   ├── index.jsx
│   └── index.css
├── electron/
│   └── main.js             # Electron entry point
├── .env.example
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## API Endpoints

The admin panel communicates with the backend API:

### Authentication
- `POST /api/auth/admin-login` - Admin login

### Dashboard
- `GET /api/admin/stats` - Platform statistics
- `GET /api/admin/rides/recent` - Recent rides

### Drivers
- `GET /api/admin/drivers` - List drivers
- `GET /api/admin/drivers/:id` - Get driver details
- `POST /api/admin/drivers/:id/block` - Block driver
- `POST /api/admin/drivers/:id/unblock` - Unblock driver

### Rides
- `GET /api/admin/rides` - List rides
- `GET /api/admin/rides/:id` - Get ride details
- `POST /api/admin/rides/:id/cancel` - Cancel ride

### Earnings
- `GET /api/admin/earnings` - Get earnings report
- `GET /api/admin/earnings/daily` - Daily earnings

## Demo Credentials

For development and testing:

- **Email**: admin@taksi.com
- **Password**: admin123

## Socket.io Events

The admin panel listens to real-time events:

- `driver:update` - Driver status updates
- `ride:update` - Ride status updates
- `stats:update` - Statistics updates
- `driver:location:${driverId}` - Driver location updates

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (tablet view)

## Performance Optimization

- Code splitting with React Router
- Lazy loading components
- Memoization for expensive computations
- Optimized CSS with Tailwind
- Image optimization

## Security

- JWT-based authentication
- Secure token storage
- CORS configuration
- Input validation
- Protected API routes

## Troubleshooting

### API Connection Issues

If you get CORS errors:
1. Ensure backend is running on correct URL
2. Update `REACT_APP_API_BASE_URL` in `.env`
3. Check backend CORS configuration

### Socket.io Connection

If real-time updates aren't working:
1. Verify `REACT_APP_SOCKET_URL` in `.env`
2. Check backend Socket.io configuration
3. Ensure admin is authenticated before connecting

## Contributing

1. Follow component structure conventions
2. Use existing services (api.js, auth.js, socket.js)
3. Maintain consistent styling with Tailwind
4. Test on mobile view (tablet)

## License

© 2024 TAKSI. All rights reserved.

## Support

For issues or questions:
1. Check documentation in backend README
2. Review API endpoint specifications
3. Contact development team

---

**Version**: 1.0.0  
**Last Updated**: 2024
