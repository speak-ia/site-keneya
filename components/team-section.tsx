"use client";

import { useState } from "react";
import Image from "next/image";

const categories = [
  "Tous",
  "Médecine & Soins",
  "Santé Publique & Prévention",
  "Coordination Communautaire",
] as const;

type Category = (typeof categories)[number];

const membres: { name: string; role: string; photo: string; position?: string; categories: Category[] }[] = [
  {
    name: "Dr Mohamed DOUMBIA",
    role: "MD ; MPH E-Santé et Télémédecine ; DIU E-Santé et Innovations Technologiques",
    photo: "/doumbia.png",
    categories: ["Médecine & Soins", "Santé Publique & Prévention"],
  },
  {
    name: "Mariam KANTE",
    role: "Sage-femme, Master II en santé sexuelle et reproductive. Actuellement à la DGSHP au Centre de Documentation, Planification, Formation et Information Sanitaire (CDPFIS)",
    photo: "/mariam.jpeg",
    categories: ["Médecine & Soins", "Santé Publique & Prévention"],
  },
  {
    name: "Mohamed TRAORE",
    role: "Ingénieur machine learning et intelligence artificielle",
    photo: "/Mohamed.jpeg",
    categories: ["Coordination Communautaire"],
  },
  {
    name: "Adama COULIBALY",
    role: "Médecin généraliste et communicant",
    photo: "/Adama.png",
    categories: ["Médecine & Soins", "Coordination Communautaire"],
  },
  {
    name: "Dr Kassoum N'DIAYE",
    role: "Médecin spécialiste en santé de la reproduction des adolescents et des jeunes",
    photo: "/kassim.jpeg",
    position: "50% 38%",
    categories: ["Médecine & Soins", "Santé Publique & Prévention"],
  },
  {
    name: "Bamody WATTARA",
    role: "Graphiste designer | UX/UI designer | Motion designer",
    photo: "/Bamody.jpeg",
    categories: ["Coordination Communautaire"],
  },
];

/** Section « Notre Équipe » filtrable par domaine. */
export function TeamSection() {
  const [active, setActive] = useState<Category>("Tous");
  const visibles =
    active === "Tous" ? membres : membres.filter((membre) => membre.categories.includes(active));

  return (
    <section className="bg-kks-gray-light py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight sm:text-4xl">
              Notre Équipe
            </h2>
            <p className="mt-3 text-base leading-relaxed text-kks-gray/70 sm:text-lg">
              Une équipe pluridisciplinaire dévouée à votre bien-être et à la santé publique,
              alliant excellence clinique, expertise de terrain et écoute humaine.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filtrer l'équipe par domaine"
            className="flex flex-wrap gap-1 self-start rounded-xl border border-gray-200 bg-white p-1.5 shadow-sm lg:max-w-xl"
          >
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active === category}
                onClick={() => setActive(category)}
                className={`rounded-lg px-4 py-2 font-heading text-sm font-semibold transition-colors ${
                  active === category
                    ? "bg-kks-green text-white shadow-sm"
                    : "text-kks-gray hover:bg-kks-green-light hover:text-kks-green"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {visibles.map((membre) => (
            <article
              key={membre.name}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative aspect-[3/2] bg-kks-green-light">
                <Image
                  src={membre.photo}
                  alt={membre.name}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top"
                  style={membre.position ? { objectPosition: membre.position } : undefined}
                />
              </div>
              <div className="p-7">
                <h3 className="font-heading text-xl font-bold">{membre.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-kks-gray/70">{membre.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
