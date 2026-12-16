import Image from 'next/image'
import Link from 'next/link'
import { useTranslations } from 'next-intl'
import Revelar from '@/components/home/Revelar'
import Seta from '@/components/home/Seta'
import { u } from '@/lib/escala'

const TRIM = { textBox: 'trim-both cap alphabetic' } as React.CSSProperties

const EXPERIENCIAS = [
  { chave: 'exp1', largura: 444, foto: '/basilica/experiencia-cupula.jpg' },
  { chave: 'exp2', largura: 444, foto: '/basilica/conhecer-presepio.jpg' },
  { chave: 'exp3', largura: 445, foto: '/images/figma-nave-wide.jpg' },
] as const

/**
 * Basílica e Convento, Experiências — design novo (Figma, nó 111:1293), desktop 1440.
 *
 * (O cabeçalho tem 96 de altura mínima: o desenho leva uma linha em branco no
 * fim do texto da direita.)
 * Fundo bege escuro 2, 31 de margem lateral e 180 de respiro. Cabeçalho (label,
 * título de 80px e texto à direita), três cartões (444/444/445, 22 entre eles)
 * com fotografia de 541, título e descrição, e uma régua com o aviso e o botão
 * "Ver mais e reservar". O destino do botão é a plataforma de reservas, que o
 * desenho ainda não nomeia ("xxx").
 */
export default function BasilicaExperiencias() {
  const t = useTranslations('basilica')

  return (
    <section id="experiencias"
      data-barra="var(--bege-escuro-2)"
      className="flex flex-col w-full px-[calc(31*var(--u))] py-[calc(180*var(--u))] max-lg:px-[calc(20*var(--u))] max-lg:py-[calc(96*var(--u))] bg-[var(--bege-escuro-2)] text-[var(--azul-escuro)]"
    >
      <div className="flex flex-col gap-[calc(80*var(--u))] max-lg:gap-[calc(48*var(--u))] w-full">
        <div className="flex flex-col gap-[calc(33*var(--u))] max-lg:gap-[calc(20*var(--u))] w-full">
          <Revelar><p className="text-[length:var(--t-etiqueta)] leading-[1.17] tracking-[calc(-0.064*var(--u))]">{t('expLabel')}</p></Revelar>
          <div className="flex items-start justify-between w-full min-h-[calc(96*var(--u))] max-lg:min-h-0 max-lg:flex-col max-lg:gap-[calc(20*var(--u))]">
            <Revelar atraso={100}>
              <h2 className="font-display text-[length:calc(80*var(--u))] leading-[1.2] tracking-[calc(-0.576*var(--u))] font-normal w-[calc(783*var(--u))] max-lg:w-full max-lg:text-[length:calc(36*var(--u))] max-lg:tracking-normal" style={TRIM}>
                {t('expTitulo')}
              </h2>
            </Revelar>
            <Revelar atraso={200}>
              <p className="w-[calc(329*var(--u))] max-lg:w-full text-[length:var(--t-corpo)] leading-[1.5]">{t('expSub')}</p>
            </Revelar>
          </div>
        </div>

        <div className="flex items-start gap-[calc(22*var(--u))] w-full max-lg:flex-col max-lg:gap-[calc(40*var(--u))] md:max-lg:flex-row md:max-lg:gap-[calc(16*var(--u))]">
          {EXPERIENCIAS.map((e, i) => (
            <Revelar key={e.chave} atraso={100 + i * 120} className="max-lg:w-full md:max-lg:w-auto md:max-lg:min-w-0 md:max-lg:flex-1">
              <div className="flex flex-col gap-[calc(20*var(--u))] max-lg:w-full!" style={{ width: u(e.largura) }}>
                <div className="relative h-[calc(541*var(--u))] max-lg:h-[calc(300*var(--u))] md:max-lg:h-[calc(240*var(--u))] w-full rounded-[calc(4*var(--u))] overflow-hidden">
                  <Image src={e.foto} alt="" fill sizes="(max-width: 767px) 90vw, (max-width: 1023px) 30vw, 31vw" className="object-cover" />
                </div>
                <div className="flex flex-col gap-[calc(20*var(--u))] w-full">
                  <h3 className="font-display text-[length:calc(40*var(--u))] max-lg:text-[length:calc(30*var(--u))] md:max-lg:text-[length:calc(24*var(--u))] leading-[calc(35.2*var(--u))] max-lg:leading-[calc(34*var(--u))] md:max-lg:leading-[calc(28*var(--u))] tracking-[calc(-0.192*var(--u))] font-normal whitespace-nowrap max-lg:whitespace-normal">
                    {t(`${e.chave}Titulo`)}
                  </h3>
                  <p className="text-[length:var(--t-corpo)] leading-[1.19]">{t(`${e.chave}Texto`)}</p>
                </div>
              </div>
            </Revelar>
          ))}
        </div>

        <Revelar>
          <div className="flex flex-col gap-[calc(40*var(--u))] w-full">
            <div aria-hidden="true" className="h-px w-full max-lg:-mx-[calc(20*var(--u))] max-lg:w-[calc(100%+40*var(--u))] border-t border-solid border-[var(--azul-escuro)] opacity-25" />
            <div className="flex items-center justify-between w-full max-lg:flex-col max-lg:items-start max-lg:gap-[calc(28*var(--u))]">
              <p className="w-[calc(542*var(--u))] max-lg:w-full font-[family-name:var(--font-body-light)] text-[length:var(--t-lead)] max-lg:text-[length:var(--t-corpo)] leading-[1.6] max-lg:leading-[1.5]" style={TRIM}>
                {t('expRodape1')}{' '}
                <br className="max-lg:hidden" />
                {t('expRodape2')}
              </p>
              <Link
                href="#"
                className="group/btn flex items-center gap-[calc(12.01*var(--u))] px-[calc(29.6*var(--u))] py-[calc(14.4*var(--u))] rounded-[calc(4*var(--u))] bg-[var(--azul-escuro)] text-[length:var(--t-etiqueta)] leading-[1.4] whitespace-nowrap text-[var(--bege-claro-2)] transition-[background-color] duration-[400ms] ease-[var(--ease-out)]"
              >
                {t('expCta')}
                <Seta className="group-hover/btn:translate-x-[calc(4*var(--u))]" />
              </Link>
            </div>
          </div>
        </Revelar>
      </div>
    </section>
  )
}
