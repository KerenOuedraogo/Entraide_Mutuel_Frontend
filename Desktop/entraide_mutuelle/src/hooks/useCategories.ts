import { useCallback, useEffect, useState } from "react";

import axiosInstance from "../api/axiosInstance";
import { categorieType } from "../types/categorieType";

export const useCreateCategorie = () => {
  const [successCreationCateg, setSuccessCreationCateg] = useState(null);
  const [loadingCreationCateg, setLoadingCreationCateg] = useState(false);
  const [errorCreationCateg, setErrorCreationCateg] = useState<string | null>(null);

  const submitCateg = async (categorie) => {
    setSuccessCreationCateg(null);
    setLoadingCreationCateg(true);
    setErrorCreationCateg(null);

    try {
      const response = await axiosInstance.post("/categories", categorie);
      console.log(response);
      setSuccessCreationCateg(response.data);
    } catch (err) {
      setErrorCreationCateg(err.message || "Erreur lors de la creation de la categorie");
    } finally {
      setLoadingCreationCateg(false);
    }
  };

  return {
    submitCateg,
    successCreationCateg,
    loadingCreationCateg,
    errorCreationCateg,
  };
};

export const useListCategorieRandom = () => {
  const [randomCateg, setRandomCateg] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getRandomCateg = (allCateg) => {
    // On retire les doublons par libelle pour eviter les repetitions visuelles.
    const uniqueByLibelle = allCateg.filter((categorie, index, array) => {
      const current = String(categorie.libelle || "").trim().toLowerCase();
      return (
        current.length > 0 &&
        index ===
          array.findIndex(
            (item) => String(item.libelle || "").trim().toLowerCase() === current
          )
      );
    });

    return uniqueByLibelle.sort(() => 0.5 - Math.random()).slice(0, 5);
  }; //fonction permettant de tirer aleatoirement 5 categories dans la liste de toutes categories

  useEffect(() => {
    let interval: number;

    const getCategListRand = async () => {
      try {
        const response = await axiosInstance.get("/categories");
        setRandomCateg(getRandomCateg(response.data)); //tirer aleatoirement des categories

        interval = setInterval(() => {
          setRandomCateg(getRandomCateg(response.data));
        }, 30000); //toutes les 30 secondes
      } catch (err) {
        setError(err.message || "Erreur lors de l'affichage de la liste de categorie aleatoire");
      } finally {
        setLoading(false);
      }
    };

    getCategListRand();

    return () => clearInterval(interval);
  }, []);

  return { randomCateg, loading, error };
};

export const useListCategorie = () => {
  const [listCateg, setListCateg] = useState([]);
  const [loadingListCateg, setLoadingListCateg] = useState(true);
  const [errorListCateg, setErrorListCateg] = useState<string | null>(null);

  useEffect(() => {
    const getCategList = async () => {
      try {
        const response = await axiosInstance.get("/categories");
        setListCateg(response.data);
      } catch (err) {
        setErrorListCateg(err.message || "Erreur lors de l'affichage de la liste de categorie");
      } finally {
        setLoadingListCateg(false);
      }
    };

    getCategList();
  }, []);

  return { listCateg, loadingListCateg, errorListCateg };
};

// export const useCategById = () => {
//   const [categ, setCateg] = useState("");
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const getCategByID = async (id) => {
//       try {
//         const data = await afficherUneCategorie();
//         setCateg(data);
//       } catch (err) {
//         setError(err.message || "Erreur inconnue");
//       }
//     };

//     getCategByID(id);
//   }, );
// };

export const useDeleteCategorie = () => {
  const [successDeleteCateg, setSuccessDeleteCateg] = useState(null);
  const [errorDeleteCateg, setErrorDeleteCateg] = useState<string | null>(null);

  const deleteCateg = useCallback(async (id:number) => {
    try {
      const response = await axiosInstance.delete(`/categories/${id}`);
      setSuccessDeleteCateg(response.data);
    } catch (err: any) {
      setErrorDeleteCateg(err.message || "Erreur lors de la suppression de la categorie");
    }
  },[]);

  return { deleteCateg, successDeleteCateg, errorDeleteCateg };
};


export const useUpdateCategorie = ()=>{

  const [successUpdateCateg, setsuccessUpdateCateg] = useState(null);
  const[errorUpdateCateg, setErrorUpdateCateg] = useState(null)

  const updateCateg = async(id:number, categorie)=>{
    try {
      const response = await axiosInstance.put(`/categories/${id}`,categorie);
      setsuccessUpdateCateg(response.data);
    } catch (err) {
      setErrorUpdateCateg(err.message || "Erreur lors de la modification de la categorie");
    }
  }

  return{updateCateg, successUpdateCateg, errorUpdateCateg}
}
