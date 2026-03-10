import { Link } from 'react-router-dom'
import { truncate } from './fonctionsUtilitaires'
import { useGetPhotoServ } from '../hooks/usePhotos';
import { ArrowRight } from 'lucide-react';
import PriceDisplay from './PriceDisplay';


interface Props {
  service: {
    id: number;
    libelle: string;
    description: string;
    vendeurUsername: string;
    photo: string;
    categorieLibelles: [];
    montant: number;
    status: string;
  };
}

const ServiceCardUser = ({ service }: Props) => {
  const { photoService } = useGetPhotoServ(service.photo)
  return (
    <div>
      <Link to={`/services/${service.id}`} className='h-68 border border-b-12 border-secondary my-5 p-7 rounded-3xl shadow-lg bg-base-100 md:w-lg cursor-pointer flex items-center gap-7'>
        <div className=' w-1/3 h-full flex items-center justify-center'>
          {photoService ? (
            <img src={photoService} alt={service.libelle} className='w-full h-full object-cover rounded-field' />
          ) : (
            <div className='w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm'>
              Chargement...
            </div>
          )}
        </div>
        <div className='w-2/3'>
          <h1 className='text-lg md:text-2xl font-serif font-semibold'>{service.libelle}</h1>
          <ul className='flex gap-2 text-xs md:text-sm text-secondary font-bold mb-1.5'>{service.categorieLibelles.map((categ) => (<li key={categ}>{categ} </li>))}</ul>
          <p className='font-light text-sm md:text-base'>{truncate(service.description, 80)}</p>
          <div className='flex items-center justify-between mt-3'>
            <PriceDisplay basePrice={service.montant} showCommission={false} size="sm" />
            <span className='btn btn-sm md:btn-md btn-link text-secondary'>Détails <ArrowRight /></span>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default ServiceCardUser