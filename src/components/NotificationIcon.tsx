import { Bell } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useListNotifNonLu } from '../hooks/useNotifications';

const NotificationIcon = () => {
  const { notificationsNonLu } = useListNotifNonLu();
  const hasNewNotifications = notificationsNonLu && notificationsNonLu.length > 0;
  return (
    <Link to="/notifications" className="relative">
      <Bell />
      {hasNewNotifications && (
        <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
      )}
    </Link>
  );
}

export default NotificationIcon