import { Link } from 'react-router-dom'
import { formatServiceCategories, formatServiceDescription, truncate } from './fonctionsUtilitaires'
import { useGetPhotoServ } from '../hooks/usePhotos';
import { ArrowRight } from 'lucide-react';
import PriceDisplay from './PriceDisplay';
import { useLanguage } from '../context/LanguageContext';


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
  const { t } = useLanguage();
  const detailsLabel = t('services.details') === 'services.details' ? 'Details' : t('services.details');
  const categories = formatServiceCategories(service.categorieLibelles);
  const description = formatServiceDescription(service.description, service.libelle, service.categorieLibelles);

  return (
    <Link
      to={`/services/${service.id}`}
      className='group border border-slate-200 border-b-8 border-b-secondary p-4 md:p-5 rounded-3xl shadow-sm bg-base-100 cursor-pointer flex items-stretch gap-4 md:gap-5 hover:shadow-xl transition-all duration-300 hover:-translate-y-1'
    >
      <div className='w-30 md:w-40 shrink-0 rounded-2xl overflow-hidden bg-slate-100 flex items-center justify-center'>
        <div className='w-full h-32 md:h-40'>
          {photoService ? (
            <img src={photoService} alt={service.libelle} className='w-full h-full object-cover' />
          ) : (
            <div className='w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm'>
              Chargement...
            </div>
          )}
        </div>
      </div>

      <div className='flex-1 min-w-0'>
        <h1 className='text-lg md:text-3xl font-extrabold leading-tight text-slate-800'>{service.libelle}</h1>

        <ul className='flex flex-wrap gap-2 text-xs md:text-sm text-secondary font-bold mt-1 mb-2'>
          {categories.map((categ) => (<li key={categ}>{categ}</li>))}
        </ul>

        <p className='text-sm md:text-base text-slate-600'>{truncate(description, 100)}</p>

        <div className='flex items-center justify-between mt-4'>
          <PriceDisplay basePrice={service.montant} showCommission={false} size="sm" />
          <span className='inline-flex items-center gap-2 text-secondary font-semibold group-hover:translate-x-1 transition-transform'>
            {detailsLabel} <ArrowRight className='size-5' />
          </span>
        </div>
      </div>
    </Link>
  )
}

export default ServiceCardUser