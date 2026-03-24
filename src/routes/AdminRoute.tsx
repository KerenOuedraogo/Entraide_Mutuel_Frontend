import { Outlet } from 'react-router-dom';
import Page404error from '../pages/Page404error';

export default function AdminRoute () {
  
  /**************************************************************************|
   * A REVOIR Lorsque le end point permettant de recuperer                   |
   * les infos de la personne connectée sera prêt                            |
   * UTILISER les données recuperer du endpoints plutot que le localStorage  |
   *                                                                         |
   * *************************************************************************
   */
  const role = sessionStorage.getItem("role");
  const normalizedRole = (role || '').trim().toLowerCase();
  const isAdminRole =
    normalizedRole === 'admin' ||
    normalizedRole === 'super admin' ||
    normalizedRole === 'superadmin' ||
    normalizedRole === 'role_admin' ||
    normalizedRole === 'role_super_admin';

  if (isAdminRole){
    return <Outlet/>
  }

  return <Page404error/>

}
