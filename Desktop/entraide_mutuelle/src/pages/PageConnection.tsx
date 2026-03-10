import { Eye, EyeOff } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import * as yup from "yup"
import PageAccueil from "./PageAccueil"
import PageError from "./PageError"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { useLogginUser } from "../hooks/useUtilisateurs"
import { useAuth } from "../hooks/useAuth"
import { LoginData } from "../types/loginDataType"



const schema = yup
  .object({
    email: yup
      .string().required("Ce champ est obligatoire"),
    password: yup
      .string().min(8, "Mininum 8 caractères").required("Ce champs est obligatoire")
  }).required()


export default function Login() {

  /*
    ============================== NOTE ============================
    Utilisation de 'react-hook-form' avec 'yup' pour gérer les formulaires
    Création de schéma d'object avec yup pour la validation des champs
  */


  const [formData, setFormData] = useState({
    "email": null,
    "password": null
  })

  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),

  })

  const { loginUser, loadingLoginUser, errorMessageLoginUser } = useAuth();

  const [showPassword, setShowPassword] = useState(false);


  const onSubmit = (data: LoginData) => {
    data = formData;
    loginUser(data);

    reset();
  };

  return (
    <div>

      <div className="static flex ">
        {/* ====================== Arrière-plan deux tonds ================= */}
        <div className="w-screen h-screen">
          <div className="h-1/2 bg-secondary"></div>
          <div className="h-1/2 bg-base-100"></div>
        </div>
        {/*================================================================= */}


        <div className="min-w-screen min-h-screen absolute flex flex-col items-center pt-12 md:pt">
          <div className="flex flex-col justify-center items-center gap-3 md:p-3 mb-4 mt-20 md:mt-0">
            <div className="w-20 flex justify-center items-center rounded-field">
              <img src="/essitechcourt.png" alt="logo-essitech" className='md:w-18 w-16' />
            </div>
            
            <h1 className='md:text-4xl text-2xl text-center font-bold text-white'>Entraide Mutuelle</h1>
          </div>

          {errorMessageLoginUser && <p className="bg-error/25 w-sm h-15 mb-4 text-sm text-error font-semibold flex items-center justify-around">{errorMessageLoginUser}</p>}

          <div className="w-92 md:w-lg border-b-16 border-secondary bg-base-100 rounded-3xl shadow-lg p-9 md:px-25 flex flex-col items-center">
            <span className="text-center text-2xl md:text-4xl font-extrabold block m-2">Connexion</span>

            <form className="space-x-4 md:space-x-0 space-y-7" onSubmit={handleSubmit(onSubmit)}>
              <div>
                <div className="flex flex-col">
                  <h3 className="text-sm md:text-base font-bold">Email</h3>
                  <input type="text" id="email" {...register("email")} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input input-secondary w-xs" placeholder="Entrer votre email" />
                </div>
                {errors.email && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.email.message}</div>}
              </div>

              <div className="flex flex-col">
                <h3 className="text-sm md:text-base font-bold">Mot de passe</h3>
                <div className="input input-secondary w-xs">
                  <input type={showPassword ? "text" : "password"} id="password" {...register("password")} onChange={(e) => setFormData({ ...formData, password: e.target.value })} placeholder="Entrer votre mot de passe" />
                  {showPassword ? <Eye className="size-5 cursor-default" onClick={() => setShowPassword((prev) => !prev)} /> : <EyeOff className="size-5 cursor-default" onClick={() => setShowPassword((prev) => !prev)} />}
                </div>
                {errors.password && <div className="h-9 bg-error px-2 pt-2 text-xs font-semibold rounded-lg border">{errors.password.message}</div>}
                <Link to="/recuperation-mot-de-passe" className="underline text-secondary font-semibold text-xs md:text-sm mt-2">Mot de passe oublié?</Link>

              </div>
              <div className="flex flex-col justify-center items-center">
                <button type="submit" disabled={loadingLoginUser} className='btn btn-md btn-secondary'>Se connecter</button>
                <h3 className="text-secondary font-semibold text-xs md:text-sm mt-3">Vous n'avez pas de compte? <span className="underline"> <Link to="/inscription">Inscrivez-vous!</Link> </span></h3>
              </div>

            </form>
          </div>
        </div>

      </div >

    </div >
  );
};