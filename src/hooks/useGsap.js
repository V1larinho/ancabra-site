import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const COM_MOVIMENTO = '(prefers-reduced-motion: no-preference)'

/**
 * Corre animações GSAP limitadas a um elemento e limpa-as ao sair.
 * Com `query` (por omissão: utilizador aceita movimento) nada corre se não corresponder.
 */
export function useGsap(setup, deps = [], query = COM_MOVIMENTO) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const mm = gsap.matchMedia(ref.current)
    mm.add(query, () => setup(ref.current, gsap))
    return () => mm.revert()
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps
  return ref
}
