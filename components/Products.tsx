'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import Container from './Container'

gsap.registerPlugin(ScrollTrigger)

const products = [
  {
    name: 'Delícia de Chocolate e Natas',
    description: 'Uma sobremesa semi-fria artesanal que combina uma textura incrivelmente cremosa com um toque crocante. Perfeita para quem procura uma experiência refrescante e única.',
    image: '/images/delicia-gelada.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Cheesecake de Morango Individual',
    description: 'Uma mousse leve e cremosa com sabor intenso a morango. Textura aveludada que proporciona uma experiência doce e refrescante.',
    image: '/images/mousse-morango.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Mousse de Maracujá com ou sem sementes',
    description: 'Uma mousse leve e refrescante com o sabor tropical do maracujá e sementes crocantes. Textura aveludada que proporciona uma experiência única e irresistível.',
    image: '/images/mousse-maracuja.webp',
    category: 'Sobremesas',
  },
   {
    name: 'Mousse de Manga',
    description: 'Uma mousse leve e refrescante feita com mangas maduras e suculentas. Textura aveludada que proporciona uma experiência tropical irresistível.',
    image: '/images/mousse-manga-taca-cheia.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Delícia de Bolacha',
    description: 'Uma sobremesa cremosa e irresistível feita com bolachas e um creme delicioso. Textura suave e sabor único que vai conquistar todos os paladares.',
    image: '/images/delicia-bolacha.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Natas do Céu',
    description: 'Uma sobremesa tradicional portuguesa com camadas de natas cremosas e bolacha maria. Textura suave e sabor delicado que derrete na boca.',
    image: '/images/natas-do-ceu-1.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Mousse de Chocolate',
    description: 'Uma mousse rica e aveludada feita com chocolate de qualidade premium. Textura leve e cremosa que derrete na boca, perfeita para os verdadeiros amantes de chocolate.',
    image: '/images/chocolate-mousse.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Aletria',
    description: 'Uma sobremesa tradicional portuguesa de aletria cremosa, delicadamente aromatizada com limão e canela. Textura suave e sabor caseiro que derrete na boca.',
    image: '/images/aletria.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Arroz Doce',
    description: 'Um arroz doce cremoso e tradicional, delicadamente aromatizado com limão e canela. Textura suave e sabor caseiro que reconforta a cada colherada.',
    image: '/images/arroz-doce.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Salame de Chocolate',
    description: 'Um clássico português irresistível, feito com chocolate rico e bolachas crocantes. Perfeito para partilhar ou saborear sozinho.',
    image: '/images/salame-chocolate-1.webp',
    category: 'Sobremesas',
  },
 
  {
    name: 'Brownie com Gelado de Morango e Molho de Chocolate',
    description: 'Um brownie rico e decadente servido com gelado caseiro cremoso de morango e coberto com molho de chocolate aveludado. Uma combinação irresistível de texturas e sabores.',
    image: '/images/brownie-strawberry-ice-cream-molho-chocolate.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Gelado the Tangerina',
    description: 'Este gelado é muito gostoso e cremoso, com um sabor refrescante e natural de tangerina. Textura suave e aveludada que derrete na boca.',
    image: '/images/gelado-tangerina.webp',
    category: 'Sobremesas',
  },
   {
    name: 'Cheesecake de Morango',
    description: 'Um cheesecake cremoso com uma camada generosa de morangos frescos. Uma sobremesa clássica feita com ingredientes de qualidade premium.',
    image: '/images/strawberry-cheescake.webp',
    category: 'Sobremesas',
  },
 
  // {
  //   name: 'Bolo Chocolate Simples',
  //   description: 'Um bolo de chocolate simples e delicioso, com textura macia e sabor autêntico.',
  //   image: '/images/bolo-chocolate-simples.webp',
  //   category: 'Sobremesas',
  // },
  {
    name: 'Quiche de Espinafres',
    description: 'Uma quiche artesanal com espinafres frescos e queijo cremoso. Perfeita para um lanche saboroso ou refeição ligeira. Podemos adicionar bacon, presunto, etc. a um custo adicional.',
    image: '/images/quiche-espinafres.webp',
    category: 'Bonus',
  },
  {
    name: 'Quiche Individual',
    description: 'Quiches artesanais individuais com cogumelos, espinafres, cenoura e corgete. Perfeitas para eventos, lanches ou refeições ligeiras.',
    image: '/images/quiche-individual.webp',
    category: 'Bonus',
  },
  {
    name: 'Pão Artesanal',
    description: 'Pão artesanal feito com massa mãe, de fermentação lenta e sabor autêntico.',
    image: '/images/pao-rustico.webp',
    category: 'Bonus',
  },
  {
    name: 'Bolo Mousse de Morango',
    description: 'Um bolo irresistível com base de brownie e coberto com uma mousse cremosa de morango. A combinação perfeita de chocolate intenso e frescura de morango.',
    image: '/images/bolo-mousse-morango.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Bolo de Cenoura',
    description: 'Um bolo húmido e aromático feito com cenouras frescas. Textura macia e sabor equilibrado que agrada a todos os paladares.',
    image: '/images/bolo-cenoura.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Bolo de Outono',
    description: 'Um bolo fofo e húmido de cenoura, com nozes crocantes em cada fatia, envolto num cremoso creme de chocolate. A combinação perfeita entre o doce caseiro da cenoura e a intensidade do chocolate.',
    image: '/images/bolo-cenoura-nozes.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Torta Sanjoanense',
    description: 'Um bolo esponja leve e arejado, recheado com um rico creme pasteleiro e coberto com um brilhante ganache de chocolate. Supremamente decadente, satisfatório e delicioso, derrete na boca.',
    image: '/images/torta-sanjonanense.webp',
    category: 'Sobremesas',
  },
   {
    name: 'Bolo Mocca',
    description: 'Um bolo rico e aromático com sabor intenso a café e chocolate. Camadas macias e húmidas que derretem na boca, perfeito para os amantes de café.',
    image: '/images/bolo-mocca-24.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Bolo Sária',
    description: 'Um bolo delicioso e cremoso de chocolate branco com recheio de fruta e chantilly. Textura suave e sabor irresistível que derrete na boca.',
    image: '/images/bolo-chocolate-branco.webp',
    category: 'Sobremesas',
  },
  {
    name: 'Bolo de Chocolate',
    description: 'Um bolo de chocolate intenso coberto com ganache de chocolate rico e aveludado. Uma experiência irresistível para os verdadeiros amantes de chocolate.',
    image: '/images/bolo-chocolate-preto.webp',
    category: 'Sobremesas',
  },
  // {
  //   name: 'Tarte de Chocolate e Caramelo',
  //   description: 'Uma tarte irresistível que combina caramelo suave e chocolate rico. Textura cremosa e sabor equilibrado que vai conquistar todos os paladares. Serve 16 fatias.',
  //   image: '/images/tarte-chocolate-caramelo.webp',
  //   category: 'Sobremesas',
  // },
  {
    name: 'Queques de Maçã e Passas',
    description: 'Queques artesanais macios e aromáticos, repletos de maçã fresca e passas suculentas. Ideais para acompanhar um café ou chá.',
    image: '/images/apple-raisin-queques.webp',
    category: 'Sobremesas',
  }
  
]

export default function Products() {
  const productsRef = useRef<HTMLElement>(null)

  const groupedProducts = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = []
    }
    acc[product.category].push(product)
    return acc
  }, {} as Record<string, typeof products>)

  const categoryInfo: Record<string, { title: string; subtitle: string }> = {
    Sobremesas: {
  title: '',
      subtitle: 'Cada sobremesa é cuidadosamente preparada com ingredientes selecionados para garantir qualidade e sabor excecional.',
    },
    Bonus: {
      title: 'Bónus',
      subtitle: 'Delícias especiais que complementam a nossa oferta.',
    },
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.products-header > *', {
        scrollTrigger: {
          trigger: '.products-header',
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      })

      gsap.utils.toArray<HTMLElement>('.products-grid').forEach((grid) => {
        gsap.from(grid.querySelectorAll('.product-card'), {
          scrollTrigger: {
            trigger: grid,
            start: 'top 80%',
          },
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          clearProps: 'transform',
        })
      })
    }, productsRef)

    ScrollTrigger.refresh()

    return () => ctx.revert()
  }, [])

  return (
    <section ref={productsRef} id="produtos" className="bg-white/40">
      <Container>

        <div className="products-header mx-auto mb-20 max-w-3xl text-center">

          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.35em] text-[#8b5a2b]">
            Os Nossos Produtos
          </p>

          <h2 className="mb-8 text-5xl text-[#3d2d22]">
            Produtos artesanais
            <br />
            feitos com dedicação.
          </h2>

          <p className="text-lg leading-9 text-stone-700">
            Cada produto é cuidadosamente preparado com ingredientes
            selecionados para garantir qualidade e sabor excecional.
          </p>

        </div>

        {Object.entries(groupedProducts).map(([category, categoryProducts], categoryIndex) => (
          <div key={category} className="mb-20 last:mb-0">
            <h3 className="mb-12 text-center text-3xl text-[#3d2d22]">
              {categoryInfo[category]?.title || category}
            </h3>

            <div className="products-grid grid items-start gap-12 lg:grid-cols-3">
              {categoryProducts.map((product, index) => (
                <article
                  key={product.name}
                  className="product-card group overflow-hidden rounded-3xl bg-[#faf6f2] transition-[scale] duration-300 hover:scale-[1.02]"
                >
                  <div className="relative aspect-square overflow-hidden bg-[#faf6f2]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={600}
                      height={600}
                      loading={categoryIndex === 0 && index < 3 ? 'eager' : 'lazy'}
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-110 object-cover ${
                        product.image === '/images/bolo-chocolate-preto.webp' 
                          ? 'object-[70%_center]' 
                          : 'object-center'
                      }`}
                    />
                  </div>

                  <div className="p-8">
                    <h3 className="mb-4 text-3xl text-[#3d2d22]">
                      {product.name}
                    </h3>

                    <p className="leading-8 text-stone-700">
                      {product.description}
                    </p>
                  </div>

                </article>
              ))}

            </div>
          </div>
        ))}

      </Container>
    </section>
  )
}
