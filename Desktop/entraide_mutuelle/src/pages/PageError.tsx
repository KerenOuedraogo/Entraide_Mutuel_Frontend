import { Frown } from "lucide-react";
import { useLocation } from "react-router-dom";

const PageError = () => {
  const location = useLocation();
  const state = location.state as { error?: string };

  return (
    <div className="h-screen flex justify-center ">
      <div className="flex flex-col justify-center items-center h-fit border border-b-8 border-error px-5 py-10 bg-base-100 rounded-2xl mt-28">
        <Frown size={50} className="mb-4"/>
        <h1 className="text-2xl font-extrabold">Erreur</h1>
        <p className="text-lg font-semibold mt-3" >{state?.error || "Une erreur est survenue"}</p>
      </div>
      
    </div>
  );
};

export default PageError;