"use client";

import React from "react";
import { Globe, MailIcon } from "lucide-react";

const Footer = () => {
  // calcul de l'annee en cours
  const currentYear = new Date().getFullYear();

  const footerGroups = [
    {
      title: "Modules",
      links: [
        "Administration",
        "Pédagogie",
        "Vie Scolaire",
        "Scolarité & Frais",
        "Cantine & Transport",
        "Inventaire",
      ],
    },
    {
      title: "Solutions",
      links: [
        "Écoles Primaires",
        "Lycées & Collèges",
        "Universités",
        "Groupes Scolaires",
        "Gestion Multi-écoles",
      ],
    },
    {
      title: "Ressources",
      links: [
        "Centre d'Aide",
        "Guides d'utilisation",
        "Webinaires",
        "Blog Eduflow",
        "Success Stories",
      ],
    },
    {
      title: "Société",
      links: ["À propos", "Carrières", "Actualités", "Partenaires", "Contact"],
    },
  ];

  return (
    <footer className="w-full border-t border-gray-100 bg-white font-sans antialiased">
      <div className="max-w-[1100px] mx-auto pt-20 pb-12 px-8">
        {/* 1. GRILLE DE LIENS COMPACTE */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          {/* Colonne Identité */}
          <div className="col-span-1 space-y-4">
            <span className="text-[18px] font-bold tracking-tighter text-[#1a1f36]">
              eduflow
            </span>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-[12px] text-[#424770] font-medium cursor-pointer hover:text-black">
                <span className="text-[14px]">
                  <Globe />
                </span>{" "}
                Cameroun
              </div>
              <div className="flex items-center gap-2 text-[12px] text-[#424770] font-medium cursor-pointer hover:text-black">
                <span className="text-[14px]">
                  <MailIcon />
                </span>{" "}
                Français
              </div>
            </div>
          </div>

          {/* Groupes de liens */}
          {footerGroups.map((group, i) => (
            <div key={i} className="space-y-4">
              <h5 className="text-[13px] font-bold text-[#1a1f36] tracking-tight">
                {group.title}
              </h5>
              <ul className="space-y-2">
                {group.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href="#"
                      className="text-[12px] text-[#424770] font-medium hover:text-[#635bff] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* 2. TRAIT DE SÉPARATION ET RÉSEAUX SOCIAUX */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-[12px] text-[#697386] font-medium">
            &copy; {currentYear} Eduflow Inc.
          </div>

          {/* ICONES SVG RÉELLES */}
          <div className="flex items-center gap-6">
            {/* LinkedIn */}
            <a
              href="#"
              className="text-[#697386] hover:text-[#0077b5] transition-colors"
              title="LinkedIn"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="#"
              className="text-[#697386] hover:text-[#1877f2] transition-colors"
              title="Facebook"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            {/* Reddit */}
            <a
              href="#"
              className="text-[#697386] hover:text-[#ff4500] transition-colors"
              title="Reddit"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.057 1.597.047.282.067.559.067.845 0 2.911-3.544 5.289-7.913 5.289-4.346 0-7.922-2.365-7.922-5.28 0-.286.02-.563.067-.845a1.748 1.748 0 0 1-1.057-1.597c0-.968.786-1.754 1.754-1.754.463 0 .875.182 1.185.476 1.162-.834 2.8-1.389 4.581-1.474l.852-4.004c.074-.348.386-.585.741-.585.05 0 .098.005.147.016l2.845.608c.011-.645.54-1.163 1.173-1.163z" />
              </svg>
            </a>

            {/* X (Twitter) */}
            <a
              href="#"
              className="text-[#697386] hover:text-black transition-colors"
              title="X"
            >
              <svg
                className="w-3.5 h-3.5"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>

            {/* TikTok */}
            <a
              href="#"
              className="text-[#697386] hover:text-black transition-colors"
              title="TikTok"
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 448 512"
              >
                <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a122.18,122.18,0,0,0,67,20.14Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
