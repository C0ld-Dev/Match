
import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import WelcomePage from './pages/WelcomePage'; 
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFound from './pages/NotFound';
import DashboardPage from './pages/DashboardPage';
import ProtectedRoute from './Components/PeotectedRoute/ProtectedRoute';

const router = createBrowserRouter([ {
    path: '/',
    element: <WelcomePage />, 
    errorElement: <NotFound />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
  {
    element: <ProtectedRoute />, 
    children: [
      {
        path: '/dashboard', 
        element: <DashboardPage />, 
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  }
]);

function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;