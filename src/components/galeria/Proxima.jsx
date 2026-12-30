import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Icon from '../ui/Icons.jsx'

export default function Proxima({ local }) {
  return (
    <Link to={`/galeria/${local.slug}`} className="group block border-t border-tinta/40 py-14">
      <div className="contentor flex flex-col items-center gap-6 text-center md:flex-row md:justify-between md:text-left">
        <img src={local.fotos[0].src} alt="" loading="lazy" className="aspect-[3/2] w-56 rounded-md object-cover transition-transform duration-500 group-hover:scale-105" />
        <p className="grow">
          <span className="block text-sm font-bold">PRÓXIMA GALERIA →</span>
          <span className="display mt-2 block text-[clamp(1.8rem,5vw,3.5rem)] leading-tight">{local.nome}</span>
        </p>
        <motion.span aria-hidden="true" animate={{ x: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 1.6 }} className="grid size-16 place-items-center rounded-full bg-tinta text-badge">
          <Icon nome="seta" className="size-7" />
        </motion.span>
      </div>
    </Link>
  )
}
