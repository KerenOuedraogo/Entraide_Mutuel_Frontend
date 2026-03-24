import { Outlet } from "react-router-dom";
import Page404error from "../pages/Page404error";


export default function UserRoute(){

  /**************************************************************************|
   * A REVOIR Lorsque le end point permettant de recuperer                   |
   * les infos de la personne connectée sera prêt                            |
   * UTILISER les données recuperer du endpoints plutot que le localStorage  |
   *                                                                         |
   * *************************************************************************
   */
  const role = sessionStorage.getItem("role");
  const normalizedRole = (role || '').trim().toLowerCase();
  const isUserRole = normalizedRole === 'utilisateur' || normalizedRole === 'user' || normalizedRole === 'role_user';

  if (isUserRole){
    return <Outlet/>
  }

  return <Page404error/>
}