import { useEffect, useState } from "react";
import { listservice } from "../api/services";
import axiosInstance from "../api/axiosInstance";

export const useListService = () => {
  const [listServ, setListServ] = useState([]);
  const [loadingListServ, setLoadingListServ] = useState(false);
  const [errorListServ, setErrorListServ] = useState<string | null>(null);

  useEffect(() => {
    const getListService = async () => {
      setLoadingListServ(true);

      try {
        const response = await axiosInstance.get("/services");
        setListServ(response.data);

      } catch (err:any) {
        setErrorListServ(err.message || "Erreur lors de l'affichage de la liste des services");
      } finally {
        setLoadingListServ(false);
      }
    };

    getListService();
  }, []);

  return { listServ, loadingListServ, errorListServ };
};


export const useListServiceEnAttente = () => {
  const [listServEnAttente, setListServEnAttente] = useState([]);
  const [loadingListServEnAttente, setLoadingListServEnAttente] = useState(false);
  const [errorListServEnAttente, setErrorListServEnAttente] = useState<string | null>(null);

  useEffect(() => {
    const getListServiceEnAttente = async () => {
      setLoadingListServEnAttente(true);

      try {
        const response = await axiosInstance.get("/services/waiting_validate");
        setListServEnAttente(response.data);
      } catch (err:any) {
        setErrorListServEnAttente(err.message || "Erreur lors de l'affichage de la liste des services");
      } finally {
        setLoadingListServEnAttente(false);
      }
    };

    getListServiceEnAttente();
  }, []);

  return { listServEnAttente, loadingListServEnAttente, errorListServEnAttente };
};


export const useListServParCateg = (libelle:string) => {
  const [listServCateg, setListServCateg] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const getServCateg = async () => {
      if(!libelle) return
      setLoading(true);
      setError(null);
      try {
        const response = await axiosInstance.get(`/services/categorie/${libelle}`);
        setListServCateg(response.data);
      } catch (err: any) {
        setError(err.message || "Erreur lors de l'affichage de la liste des services par categorie");
      } finally {
        setLoading(false);
      }
    };

    getServCateg();
  }, [libelle]);

  return { listServCateg, loading, error };
};

export const useFindServById = (id:number) => {
  const [servById, setServById] = useState({});
  const [loadingServById, setLoadingServById] = useState(true);
  const [errorServById, setErrorServById] = useState<string | null>(null);

  useEffect(() => {
    const getServById = async () => {
      setLoadingServById(true);
      setErrorServById(null);
      try {
        const response = await axiosInstance.get(`/services/${id}`);
        setServById(response.data);
      } catch (err: any) {
        setErrorServById(err.message || "Erreur lors de l'affichage du service");
      } finally {
        setLoadingServById(false);
      }
    };

    if(id && !isNaN(id)) {
      getServById();
    } else {
      setLoadingServById(false);
      setErrorServById("ID de service invalide");
    }

  }, [id]);

  return { servById, loadingServById, errorServById };
};

export const useCreateService = () => {
  const [successCreation, setSuccessCreation] = useState(null);
  const [loadingCreateService, setLoadingCreateService] = useState(false);
  const [errorCreation, setErrorCreation] = useState<string | null>(null);

  const createService = async (service) => {
    setLoadingCreateService(true);
    setSuccessCreation(null);
    setErrorCreation(null);

    try {
      const response = await axiosInstance.post("/services", service,{
        headers:{
          'Content-Type':'multipart/form-data'
        }
      });
      setSuccessCreation(response.data);
    } catch (err: any) {
      setErrorCreation(err.response?.data?.message || err.response?.data?.debugMessage || err.message || "Erreur lors de la creation du service");
    } finally {
      setLoadingCreateService(false);
    }
  };
  return{ createService, successCreation, errorCreation, loadingCreateService };
};


export const useDeleteService =()=>{
  const[successDelete, setSuccessDelete] = useState(null);
  const[loadingDelete, setLoadingDelete] = useState(false);
  const[errorDelete, setErrorDelete] = useState(null);

  const deleteService = async (id:number) =>{
    setLoadingDelete(true);
    setErrorDelete(null);
    setSuccessDelete(null);
    try {
      const response = await axiosInstance.delete(`/services/${id}`);
      setSuccessDelete(response.data)
    } catch (err: any) {
      setErrorDelete(err.message || "Erreur lors de la suppression")
    } finally {
      setLoadingDelete(false);
    }
  }

  return {deleteService, successDelete, errorDelete, loadingDelete};
}

export const useCreateServiceAdmin = () => {
  const [successCreationAdmin, setSuccessCreationAdmin] = useState(null);
  const [loadingCreateServiceAdmin, setLoadingCreateServiceAdmin] = useState(false);
  const [errorCreationAdmin, setErrorCreationAdmin] = useState<string | null>(null);

  const createServiceAdmin = async (service) => {
    setLoadingCreateServiceAdmin(true);
    setSuccessCreationAdmin(null);
    setErrorCreationAdmin(null);

    try {
      const response = await axiosInstance.post("/services/create", service,{
        headers:{
          'Content-Type':'multipart/form-data'
        }
      });
      setSuccessCreationAdmin(response.data);
    } catch (err: any) {
      setErrorCreationAdmin(err.response?.data?.message || err.response?.data?.debugMessage || err.message || "Erreur lors de la creation du service");
    } finally {
      setLoadingCreateServiceAdmin(false);
    }
  };
  return{ createServiceAdmin, successCreationAdmin, errorCreationAdmin, loadingCreateServiceAdmin };
};

export const useUpdateService = () => {
  const [successUpdateServ, setSuccessUpdateServ] = useState(null);
  const [loadingUpdateServ, setLoadingUpdateServ] = useState(false);
  const [errorUpdateServ, setErrorUpdateServ] = useState(null);

  const updateService = async (service, id) => {
    setLoadingUpdateServ(true);
    setErrorUpdateServ(null);
    setSuccessUpdateServ(null);
    try {
      const response = await axiosInstance.put(`/services/${id}`, service, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setSuccessUpdateServ(response.data);
    } catch (err: any) {
      setErrorUpdateServ(err.message || "Erreur lors de la modification du service");
    } finally {
      setLoadingUpdateServ(false);
    }
  };

  return { updateService, successUpdateServ, errorUpdateServ, loadingUpdateServ };
};


export const useListServRendu = () =>{
  const [servRendus, setServRendus] = useState([]);
  const [errorServRendus, setErrorServRendus] = useState(null);

  useEffect(()=>{
    const listServRendus = async()=>{
      try {
        const response = await axiosInstance.get("/stat/rendered-services");
        setServRendus(response.data);
      } catch (err:any) {
        setErrorServRendus(err.message || "Erreur lors de l'affichage de la liste de services rendus");
      }
    }
    listServRendus()
  },[])

  return{servRendus, errorServRendus}
}

export const useListServDemande = () =>{
  const [servDemandes, setServDemandes] = useState([]);
  const [errorServDemandes, setErrorServDemandes] = useState(null);

  useEffect(()=>{
    const listServDemandes = async()=>{
      try {
        const response = await axiosInstance.get("/stat/requested-services");
        setServDemandes(response.data);
      } catch (err:any) {
        setErrorServDemandes(err.message || "Erreur lors de l'affichage de la liste de services demandés");
      }
    }
    listServDemandes()
  },[])

  return{servDemandes, errorServDemandes}
}

export const useListServPropose = () =>{
  const [servProposes, setServProposes] = useState([]);
  const [errorServProposes, setErrorServProposes] = useState(null);

  useEffect(()=>{
    const listServProposes = async()=>{
      try {
        const response = await axiosInstance.get("/stat/offer-services");
        setServProposes(response.data);
      } catch (err:any) {
        setErrorServProposes(err.message || "Erreur lors de l'affichage de la liste de services demandés");
      }
    }
    listServProposes()
  },[])

  return{servProposes, errorServProposes}
}

export const useDemanderService = () =>{
  const [successDemandeServ, setSuccessDemandeServ] = useState<string|null>(null);
  const [errorDemandeServ, setErrorDemandeServ] = useState<string|null>(null);

  const demanderService = async(infoService) =>{
    try {
      const response = await axiosInstance.post("/services/requests", infoService)
      setSuccessDemandeServ(response.data)
    } catch (err:any) {
      setErrorDemandeServ(err.message || "Erreur lors de la demande du service")
    }
  }

  return {demanderService, successDemandeServ, errorDemandeServ}
}

export const useValidateServ = () =>{
  const [successValidate, setSuccessValidate] = useState<string|null>(null)
  const [errorValidate, setErrorValidate] = useState<string|null>(null)

  const validateService = async(idService:string|number) =>{
    setSuccessValidate(null)
    setErrorValidate(null)
    try {
      const response = await axiosInstance.patch(`/services/${idService}/validate-offer`)
      setSuccessValidate(response.data)
    } catch (err:any) {
      setErrorValidate(err.response?.data?.message||"Erreur lors de la validation du service")
    }
  }
  
  return {validateService, successValidate, errorValidate}
}

export const useDenyServ = () =>{
  const [successDeny, setSuccessDeny] = useState<string|null>(null)
  const [errorDeny, setErrorDeny] = useState<string|null>(null)

  const denyService = async(idService:string|number, motif:any) =>{
    setSuccessDeny(null)
    setErrorDeny(null)
    try {
      const response = await axiosInstance.patch(`/services/${idService}/deny-offer`, motif)
      setSuccessDeny(response.data)
    } catch (err:any) {
      setErrorDeny(err.response?.data?.message||"Erreur lors du rejet du service")
    }
  }
  
  return {denyService, successDeny, errorDeny}
}


export const useListTopServ = () =>{
  const [topServices, setTopServices] = useState([]);
  const [errorTopServices, setErrorTopServices] = useState(null);

  useEffect(()=>{
    const listTopServ = async()=>{
      try {
        const response = await axiosInstance.get("/top-services");
        setTopServices(response.data);
      } catch (err:any) {
        setErrorTopServices(err.message || "Erreur lors de l'affichage de la liste de services à la une");
      }
    }
    listTopServ()
  },[])

  return{topServices, errorTopServices}
}