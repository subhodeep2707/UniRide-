import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './redux/store';
import setAuthToken from './utils/setAuthToken';
import { loadUser } from './redux/actions/authActions';
import './App.css';

// Import layouts
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Import pages (to be created)
import Home from './pages/Home';
import Register from './pages/auth/Register';
import Login from './pages/auth/Login';
import VerifyEmail from './pages/auth/VerifyEmail';
import ForgotPassword from './pages/auth/ForgotPassword';
import ResetPassword from './pages/auth/ResetPassword';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import RidesList from './pages/rides/RidesList';
import RideDetail from './pages/rides/RideDetail';
import CreateRide from './pages/rides/CreateRide';
import CommunityList from './pages/community/CommunityList';
import CommunityDetail from './pages/community/CommunityDetail';
import CreatePost from './pages/community/CreatePost';

// Import components
import Alert from './components/common/Alert';
import PrivateRoute from './components/routing/PrivateRoute';

if (localStorage.token) {
  setAuthToken(localStorage.token);
}

const App = () => {
  useEffect(() => {
    store.dispatch(loadUser());
  }, []);

  return (
    <Provider store={store}>
      <Router>
        <Alert />
        <Switch>
          {/* Public routes with MainLayout */}
          <Route exact path="/">
            <MainLayout>
              <Home />
            </MainLayout>
          </Route>
          <Route exact path="/register">
            <MainLayout>
              <Register />
            </MainLayout>
          </Route>
          <Route exact path="/login">
            <MainLayout>
              <Login />
            </MainLayout>
          </Route>
          <Route exact path="/verify-email/:token">
            <MainLayout>
              <VerifyEmail />
            </MainLayout>
          </Route>
          <Route exact path="/forgot-password">
            <MainLayout>
              <ForgotPassword />
            </MainLayout>
          </Route>
          <Route exact path="/reset-password/:token">
            <MainLayout>
              <ResetPassword />
            </MainLayout>
          </Route>

          {/* Private routes with DashboardLayout */}
          <PrivateRoute exact path="/dashboard">
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          </PrivateRoute>
          <PrivateRoute exact path="/profile">
            <DashboardLayout>
              <Profile />
            </DashboardLayout>
          </PrivateRoute>
          <PrivateRoute exact path="/rides">
            <DashboardLayout>
              <RidesList />
            </DashboardLayout>
          </PrivateRoute>
          <PrivateRoute exact path="/rides/:id">
            <DashboardLayout>
              <RideDetail />
            </DashboardLayout>
          </PrivateRoute>
          <PrivateRoute exact path="/create-ride">
            <DashboardLayout>
              <CreateRide />
            </DashboardLayout>
          </PrivateRoute>
          <PrivateRoute exact path="/community">
            <DashboardLayout>
              <CommunityList />
            </DashboardLayout>
          </PrivateRoute>
          <PrivateRoute exact path="/community/:id">
            <DashboardLayout>
              <CommunityDetail />
            </DashboardLayout>
          </PrivateRoute>
          <PrivateRoute exact path="/create-post">
            <DashboardLayout>
              <CreatePost />
            </DashboardLayout>
          </PrivateRoute>
        </Switch>
      </Router>
    </Provider>
  );
};

export default App;
