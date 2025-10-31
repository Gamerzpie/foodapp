import React, { useContext } from 'react';
import { AppContext } from './context/AppContext';
import AuthScreen from './components/LoginScreen';
import AdminPanel from './components/panels/AdminPanel';
import VendorPanel from './components/panels/VendorPanel';
import UserPanel from './components/panels/UserPanel';
import DeliveryPanel from './components/panels/DeliveryPanel';
import { UserRole } from './types';
import { XIcon } from './components/Icons';

const NotificationToast: React.FC<{ notification: any; onClose: () => void }> = ({ notification, onClose }) => {
  return (
    <div className="fixed top-5 right-5 bg-white shadow-lg rounded-lg p-4 w-80 z-[100] border-l-4 border-primary">
      <div className="flex items-start">
        <div className="flex-1">
          <p className="font-bold text-gray-800">New Notification</p>
          <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
        </div>
        <button onClick={onClose} className="ml-2 text-gray-400 hover:text-gray-600">
          <XIcon />
        </button>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const { currentUser, notifications, markNotificationAsRead } = useContext(AppContext);

  const unreadNotifications = currentUser ? notifications.filter(n => n.userId === currentUser.id && !n.read) : [];

  const renderPanel = () => {
    if (!currentUser) {
      return <AuthScreen />;
    }
    switch (currentUser.role) {
      case UserRole.ADMIN:
        return <AdminPanel />;
      case UserRole.VENDOR:
        return <VendorPanel />;
      case UserRole.CUSTOMER:
        return <UserPanel />;
      case UserRole.DELIVERY_MAN:
        return <DeliveryPanel />;
      default:
        return <div>Invalid user role.</div>;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800">
      {renderPanel()}
      <div className="fixed top-5 right-5 space-y-3 z-[100]">
        {unreadNotifications.map(notification => (
          <NotificationToast
            key={notification.id}
            notification={notification}
            onClose={() => markNotificationAsRead(notification.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default App;