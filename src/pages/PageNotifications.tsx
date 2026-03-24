import React, { useMemo, useState } from 'react';
import dayjs from 'dayjs';
import isToday from 'dayjs/plugin/isToday';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isBetween from 'dayjs/plugin/isBetween';
import { Link } from 'react-router-dom';
import Menu from '../components/Menu';
import MenuAdmin from '../components/MenuAdmin';
import { useListNotification, useListNotifNonLu } from '../hooks/useNotifications';
import axiosInstance from '../api/axiosInstance';
import { mutate } from 'swr';

dayjs.extend(isToday);
dayjs.extend(isSameOrAfter);
import { useLanguage } from '../context/LanguageContext';
dayjs.extend(isSameOrBefore);
dayjs.extend(isBetween);

type Period = 'all' | 'today' | 'week' | 'month';

const PageNotifications = () => {
  const role = sessionStorage.getItem('role');

  const { notifications, errorListNotifs } = useListNotification();
  const { notificationsNonLu, errorListNotifsNonLu } = useListNotifNonLu();
  const { t } = useLanguage();
  const tx = (key: string, fallback: string) => {
    const value = t(key);
    return value === key ? fallback : value;
  };

  const [nonLu, setNonLu] = useState(false)

  const [period, setPeriod] = useState<Period>('all');

  const filteredNotifications = useMemo(() => {
    const source = nonLu ? notificationsNonLu : notifications;
    if (period === "all") {
      return source
    }
    return source.filter((notif) => {
      const notifDate = dayjs(notif.date);
      const now = dayjs();

      if (period === 'today') {
        return notifDate.isToday();
      }
      if (period === 'week') {
        return notifDate.isBetween(now.startOf('week'), now.endOf('week'), null, '[]');
      }
      if (period === 'month') {
        return notifDate.isBetween(now.startOf('month'), now.endOf('month'), null, '[]');
      }
      return false;
    });
  }, [nonLu, period, notifications, notificationsNonLu])

  const sortedNotifications = [...filteredNotifications].sort((a, b) => dayjs(b.date).diff(dayjs(a.date)));

  const handleMarquerCommeLue = async (notifId: number | string) => {
    try {
      await axiosInstance.post(`/notification/markAsRead/${notifId}`);

      //Rechargement des données
      mutate('/notification/for-connectuser');
      mutate('/notification/Unread/for-connectuser');
    } catch (err) {
      console.error("Erreur lors de la mise à jour de la liste de notifications :", err);
    }
  };

  console.log(sortedNotifications)

  return (
    <div className="min-h-screen p-5 flex flex-col gap-4 overflow-y-auto scroll-smooth">
      {/* Menu selon le rôle */}
      {(role === "Admin" || role === "Super admin") && <MenuAdmin />}
      {role === 'Utilisateur' && <Menu />}

      {/* Contenu principal */}
      <div className="pt-28 md:pl-25">
        {(errorListNotifs || errorListNotifsNonLu) && <div className='border p-3 mb-3 rounded-2xl text-error text-sm font-semibold bg-error/20'>Une erreur est survenue lors de l'affichage de vos notifications</div>}
        <div className="flex justify-between items-center mt-7">
          <h1 className="text-2xl md:text-4xl font-semibold">Notifications</h1>
          <div className='flex flex-col-reverse gap-2 md:flex-row md:items-center justify-between md:w-xs'>
            <span className='flex items-center justify-between gap-2 text-sm font-semibold py-2 px-4 rounded-2xl shadow-lg bg-base-100'>
              Non lue
              <input
                type="checkbox"
                className='toggle'
                checked={nonLu}
                onChange={() => setNonLu(prev => !prev)}
                title={tx('notifications.unread', 'Non lues')}
                aria-label={tx('notifications.unread', 'Non lues')}
              />
            </span>
            <select
              className="text-sm font-semibold bg-base-100 py-3 px-4 rounded-2xl shadow-lg"
              onChange={(e) => setPeriod(e.target.value as Period)}
              title={tx('notifications.periodFilter', 'Filtrer par periode')}
              aria-label={tx('notifications.periodFilter', 'Filtrer par periode')}
            >
              <option value="all">Toutes</option>
              <option value="today">Aujourd'hui</option>
              <option value="week">Cette semaine</option>
              <option value="month">Ce mois</option>
            </select>
          </div>

        </div>


        {/* Liste des notifications */}
        <div className="mt-7 md:mt-12 space-y-4">
          {sortedNotifications.length === 0 ? (
            <div className='text-sm md:text-base'>Aucune notification disponible pour le moment.</div>
          ) : (
            sortedNotifications.map((notif) => (
              <Link
                key={notif.id}
                to={notif.type === "Service" ? "/services-proposes" : notif.type === "Compte" ? "/profil" : notif.type === "Recharge" ? "/portefeuille" : ""}
                className="btn btn-ghost h-20 bg-base-100 grid grid-cols-4 gap-6 font-semibold shadow"
                onClick={() => handleMarquerCommeLue(notif.id)}
              >
                <div className="col-span-1 text-center h-12 content-center-safe flex items-center justify-center">
                  {notif.lue.toString() === "false" && <span className='badge badge-xs badge-accent mr-1 text-base-100'><span className='hidden md:block'>new</span></span>}
                  <span className="text-secondary text-sm md:text-lg">{notif.type}</span>
                </div>
                <div className="col-span-3 text-left h-12 flex items-center">
                  <span className="md:hidden text-xs">{notif.message}</span>
                  <span className="hidden md:block text-lg">{notif.message}</span>
                </div>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default PageNotifications;
