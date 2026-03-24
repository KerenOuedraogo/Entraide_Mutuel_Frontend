import { Route, Routes } from 'react-router-dom'
import PageInscription from '../pages/PageInscription'
import PageConnection from '../pages/PageConnection'
import PageError from '../pages/PageError'
import PagePresentation from '../pages/PagePresentation'
import PageAccueil from '../pages/PageAccueil'

import Page404error from '../pages/Page404error'
import PrivateRoute from './PrivateRoute'
import PageService from '../pages/PageService'

import PageCreationService from '../pages/PageCreationService'
import PageDashbordAdmin from '../pages/admin/PageDashbordAdmin'
import PageGestionServiceAdmin from '../pages/admin/PageGestionServiceAdmin'
import PageGestionUsers from '../pages/admin/PageGestionUsers'
import PageGestionYennenga from '../pages/admin/PageGestionYennenga'
import PageTransactionsHistoriqAdmin from '../pages/admin/PageTransactionsHistoriqAdmin'
import PageServiceDetails from '../pages/PageServiceDetails'
import PageServicesParCategorie from '../pages/PageServicesParCategorie'

import PageTransactions from '../pages/PageTransactions'
import PageProfil from '../pages/PageProfil'
import PageNotifications from '../pages/PageNotifications'
import PagePortefeuille from '../pages/PagePortefeuille'
import PageParametre from '../pages/PageParametre'
import PageCategorieAdmin from '../pages/admin/PageCategorieAdmin'
import PageModifierMotDePasse from '../pages/PageModifierMotDePasse'
import PageRechargeCompte from '../pages/PageRechargeCompte'
import PageServicesProposes from '../pages/PageServicesProposes'
import PageTransactionsDetails from '../pages/PageTransactionsDetails'
import PageServicesRendus from '../pages/PageServicesRendus'
import PageServicesDemandes from '../pages/PageServicesDemandes'
import PageTransactionsDetailsAdmin from '../pages/admin/PageTransactionsDetailsAdmin'
import PageModifierYennengaValeur from '../pages/admin/PageModifierYennengaValeur'
import AdminRoute from './AdminRoute'
import UserRoute from './UserRoute'
import PageActiverCompteInscription from '../pages/PageActiverCompteInscription'
import PageModifierMotDePassePortefeuille from '../pages/PageModifierMotDePassePortefeuille'
import PagePolitiqueConfidentilite from '../pages/PagePolitiqueConfidentilite'
import PageAbonnement from '../pages/PageAbonnement'
import PageVerificationCode from '../pages/PageVerificationCode'
import PageRecupererMotDePasse from '../pages/PageRecupererMotDePasse'
import PageNouveauMotDePasse from '../pages/PageNouveauMotDePasse'
import PageSuccessDemandeRecupererMotDePasse from '../pages/PageSuccessDemandeRecupererMotDePasse'
import PageTopServicesAdmin from '../pages/admin/PageTopServicesAdmin'
import PageStatistiquesAdmin from '../pages/admin/PageStatistiquesAdmin'
import PageServiceDemandeNonRecu from '../pages/PageServiceDemandeNonRendu'
import PageServiceDemandeNonRendu from '../pages/PageServiceDemandeNonRendu'
import PageGestionServicesListe from '../pages/admin/PageGestionServicesListe'
import PageModifierService from '../pages/admin/PageModifierService'
import PageGestionCommission from '../pages/admin/PageGestionCommission'
import PageCreationProfilUtilisateur from '../pages/admin/PageCreationProfilUtilisateur'
import PageModifierUtilisateurAdmin from '../pages/admin/PageModifierUtilisateurAdmin'
import PageCreationServiceAdmin from '../pages/admin/PageCreationServiceAdmin'
import { PageMessaging } from '../pages/PageMessaging'


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<PagePresentation />} />
      <Route path="/connexion" element={<PageConnection />} />

      <Route path="/recuperation-mot-de-passe" element={<PageRecupererMotDePasse />} />
      <Route path="/verification-code" element={<PageVerificationCode />} />
      <Route path="/succes-demande-de-recuperation" element={<PageSuccessDemandeRecupererMotDePasse />} />
      <Route path="/nouveau-mot-de-passe" element={<PageNouveauMotDePasse />} />


      <Route element={<PrivateRoute />}>
        <Route element={<AdminRoute />}>
          <Route path='/tableau-de-bord-admin' element={<PageDashbordAdmin />} />

          <Route path='/statistiques-admin' element={<PageStatistiquesAdmin />} />
          
          <Route path="/gestion-des-services" element={<PageGestionServiceAdmin />} />
          <Route path="/admin/creation-service" element={<PageCreationServiceAdmin />} />
          <Route path="/gestion-des-services-liste" element={<PageGestionServicesListe />} />
          <Route path="/admin/modifier-service/:id" element={<PageModifierService />} />
          <Route path="/gestion-des-commissions" element={<PageGestionCommission />} />
          <Route path="/top-services" element={<PageTopServicesAdmin />} />
          <Route path="/nouvelle-categorie" element={<PageCategorieAdmin />} />

          <Route path='/gestion-des-utilisateurs' element={<PageGestionUsers />} />
          <Route path='/admin/modifier-utilisateur/:id' element={<PageModifierUtilisateurAdmin />} />
          <Route path='/creation-profil-utilisateur' element={<PageCreationProfilUtilisateur />} />

          <Route path='/historique-des-transactions' element={<PageTransactionsHistoriqAdmin />} />
          <Route path='/details-transaction-admin' element={<PageTransactionsDetailsAdmin />} />

          <Route path="/gestion-du-yennenga" element={<PageGestionYennenga />} />
          <Route path="/modifier-valeur-du-yennenga" element={<PageModifierYennengaValeur />} />
        </Route>

        <Route element={<UserRoute />}>
          <Route path="/accueil" element={<PageAccueil />} />

          <Route path='/modifier-mot-de-passe' element={<PageModifierMotDePasse />} />
          
          
          <Route path='/services-rendus' element={<PageServicesRendus />} />
          <Route path='/services-non-rendus' element={<PageServiceDemandeNonRendu />} />
          <Route path='/services-demandes' element={<PageServicesDemandes />} />
          
          <Route path='service/:categorie' element={<PageServicesParCategorie />} />

          <Route path="/transactions" element={<PageTransactions />} />
          <Route path='/details-transaction' element={<PageTransactionsDetails />} />

          <Route path='/portefeuille' element={<PagePortefeuille />} />
          <Route path='/modifier-mot-de-passe-compte-yennenga' element={<PageModifierMotDePassePortefeuille />} />
          <Route path='/recharge-yennenga' element={<PageRechargeCompte />} />

          <Route path='/abonnement' element={<PageAbonnement />} />
        </Route>


        <Route path="/services" element={<PageService />} />
        <Route path='/services-proposes' element={<PageServicesProposes />} />
        <Route path='/services/:id' element={<PageServiceDetails />} />
        <Route path="/profil" element={<PageProfil />} />
        <Route path='/nouveau-service' element={<PageCreationService />} />
        <Route path='/parametre' element={<PageParametre />} />
        <Route path='/notifications' element={<PageNotifications />} />
        <Route path='/messagerie' element={<PageMessaging />} />

      </Route>

      <Route path="/inscription" element={<PageInscription />} />
      <Route path="/politique-de-confidentialite" element={<PagePolitiqueConfidentilite />} />
      <Route path='/activation-du-compte-par-email' element={<PageActiverCompteInscription/>}/>
      <Route path="/erreur" element={<PageError />} />
      <Route path="*" element={<Page404error />} />
    </Routes>
  )
} 
