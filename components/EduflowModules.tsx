"use client";

import React from "react";

const StripeSolutions = () => {
  return (
    <section className="max-w-[1100px] mx-auto py-24 px-8 font-sans antialiased">
      {/* HEADER */}
      <div className="max-w-[800px] mb-16">
        <h2 className="text-[24px] leading-[1.2] font-bold tracking-tight text-[#1a1f36]">
          Des modules flexibles pour chaque aspect de votre école.{" "}
          <span className="text-[#697386] font-medium">
            Pilotez votre établissement avec un ensemble complet d'outils
            administratifs, pédagogiques et financiers—conçus pour fonctionner
            ensemble.
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* CARTE 1 : ADMINISTRATION & SCOLARITÉ */}
        <div className="relative bg-[#f7f9fc] rounded-sm overflow-hidden flex flex-col h-[480px] border border-gray-50 shadow-sm">
          <div className="p-10 pb-0 flex justify-between items-start z-30">
            <h3 className="text-[19px] font-bold text-[#1a1f36] max-w-[260px] leading-tight">
              Gérez les inscriptions et les frais de scolarité en toute
              simplicité
            </h3>
            <div className="w-6 h-6 bg-[#635bff]/10 rounded flex items-center justify-center">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#635bff"
                strokeWidth="3"
              >
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              </svg>
            </div>
          </div>

          <div className="relative flex-1">
            {/* Background Swoosh */}
            <div
              className="absolute -right-10 top-10 w-[120%] h-[120%] bg-gradient-to-tr from-[#635bff] via-[#ff5f6d] to-[#ffc371] opacity-90"
              style={{
                borderRadius: "50% 50% 0 0 / 10% 10% 0 0",
                transform: "skewY(-10deg)",
              }}
            ></div>

            {/* TERMINAL UI (Recu de paiement) */}
            <div className="absolute left-10 bottom-4 w-[145px] h-[300px] bg-white rounded-[28px] border-[6px] border-[#1a1f36] z-40 shadow-2xl overflow-hidden">
              <div className="flex justify-center pt-2 pb-2">
                <div className="w-6 h-1 bg-gray-100 rounded-full"></div>
              </div>
              <div className="px-3 text-center">
                <div className="flex justify-center mb-1">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="#a3acb9"
                  >
                    <path d="M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zM4 18V6h16v12H4z" />
                  </svg>
                </div>
                <p className="text-[7px] text-gray-400 font-bold uppercase tracking-wider">
                  Reçu Scolarité
                </p>
                <p className="text-[18px] font-extrabold text-[#1a1f36] mt-0.5">
                  150.000
                </p>
                <p className="text-[6px] text-gray-400 font-medium tracking-tight">
                  FCFA - Paiement validé
                </p>
              </div>
              <div className="mt-4 px-3 space-y-2">
                <div className="flex justify-between text-[7px] text-[#1a1f36] font-medium">
                  <span>Inscription</span>
                  <span>50.000</span>
                </div>
                <div className="flex justify-between text-[7px] text-[#1a1f36] font-medium">
                  <span>Tranche 1</span>
                  <span>100.000</span>
                </div>
                <div className="flex justify-between text-[7px] text-[#1a1f36] font-medium">
                  <span>Frais APEE</span>
                  <span>10.000</span>
                </div>
                <div className="flex justify-between text-[8px] text-[#1a1f36] font-bold border-t border-gray-100 pt-1">
                  <span>Total</span>
                  <span>160.000</span>
                </div>
              </div>
              <div className="absolute bottom-6 left-3 right-3 h-8 bg-[#ffdecb] rounded flex items-center justify-center text-[9px] font-bold text-[#ff5f6d]">
                Imprimer
              </div>
            </div>

            {/* BROWSER UI (Fiche Eleve) */}
            <div className="absolute left-[185px] bottom-0 w-[420px] h-[310px] bg-white rounded-t-sm shadow-2xl z-30 border-t border-l border-gray-100 overflow-hidden">
              <div className="bg-[#fcfdfe] px-4 py-2 flex items-center gap-1.5 border-b border-gray-50">
                <div className="flex gap-1">
                  <div className="w-1 h-1 rounded-full bg-gray-200"></div>
                  <div className="w-1 h-1 rounded-full bg-gray-200"></div>
                  <div className="w-1 h-1 rounded-full bg-gray-200"></div>
                </div>
                <div className="ml-4 h-3.5 w-44 bg-white border border-gray-100 rounded-full text-[6px] px-2 flex items-center text-gray-300">
                  eduflow.com/admin/eleves/fiche
                </div>
              </div>

              <div className="p-6">
                <p className="text-[9px] font-extrabold text-[#1a1f36] mb-6 tracking-tight">
                  FICHE ÉLÈVE
                </p>
                <div className="flex gap-8">
                  <div className="flex-1 space-y-4">
                    <div>
                      <label className="text-[7px] font-bold text-gray-400 block mb-1">
                        Nom de l'élève
                      </label>
                      <input
                        type="text"
                        value="Jean-Baptiste Kamga"
                        readOnly
                        className="w-full text-[8px] p-1.5 border border-gray-100 rounded bg-white outline-none"
                      />
                    </div>
                    <div className="flex gap-2">
                      <div className="h-6 flex-1 bg-[#00d66f] rounded flex items-center justify-center text-white text-[8px] font-bold gap-1 shadow-sm px-2">
                        Validé
                      </div>
                      <div className="h-6 flex-1 bg-black rounded flex items-center justify-center text-white text-[8px] font-bold gap-1 px-2">
                        Modifier
                      </div>
                    </div>
                    <div>
                      <p className="text-[7px] font-medium text-gray-400 mb-2">
                        Services activés
                      </p>
                      <div className="space-y-1.5 border border-gray-100 rounded-lg p-2">
                        {[
                          "Cantine",
                          "Transport Scolaire",
                          "Bibliothèque",
                          "Activités Sportives",
                          "Assurance Scolaire",
                        ].map((method, idx) => (
                          <div key={method} className="flex items-center gap-2">
                            <div
                              className={`w-2 h-2 rounded-full border border-gray-200 ${idx === 1 ? "bg-indigo-600 border-indigo-600" : ""}`}
                            ></div>
                            <span
                              className={`text-[7px] font-medium ${idx === 1 ? "text-indigo-600" : "text-gray-500"}`}
                            >
                              {method}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="h-7 w-full bg-[#ffdecb] rounded flex items-center justify-center text-[9px] font-bold text-[#ff5f6d]">
                      Enregistrer
                    </div>
                  </div>
                  <div className="w-[140px] pt-1">
                    <p className="text-[8px] font-bold text-[#1a1f36] mb-3">
                      Résumé Annuel
                    </p>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="w-10 h-10 bg-gray-50 rounded flex items-center justify-center p-1 border border-gray-100">
                        <div className="w-full h-full bg-gray-200 rounded"></div>
                      </div>
                      <div className="flex-1">
                        <p className="text-[7px] font-bold text-[#1a1f36] leading-tight">
                          Grade Scolaire
                        </p>
                        <p className="text-[7px] text-gray-400">Terminale C</p>
                      </div>
                    </div>
                    <div className="space-y-1.5 text-[7px] border-t border-gray-50 pt-3">
                      <div className="flex justify-between text-gray-400">
                        <span>Frais Totaux</span>
                        <span>450.000</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Déjà payé</span>
                        <span>150.000</span>
                      </div>
                      <div className="flex justify-between text-gray-400">
                        <span>Reste à payer</span>
                        <span>300.000</span>
                      </div>
                      <div className="flex justify-between font-bold text-[#1a1f36] pt-1 border-t border-gray-50 mt-1">
                        <span>Statut</span>
                        <span className="text-red-500">En attente</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CARTE 2 : PÉDAGOGIE & RÉSULTATS */}
        <div className="relative bg-[#f7f9fc] rounded-sm overflow-hidden flex flex-col h-[480px] border border-gray-50 shadow-sm">
          <div className="p-10 pb-0 flex justify-between items-start z-30">
            <h3 className="text-[19px] font-bold text-[#1a1f36]">
              Pilotez la réussite académique en temps réel
            </h3>
            <div className="w-6 h-6 bg-[#635bff]/10 rounded flex items-center justify-center">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#635bff"
                strokeWidth="3"
              >
                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
              </svg>
            </div>
          </div>

          <div className="relative flex-1">
            {/* Background Swoosh */}
            <div
              className="absolute -right-20 top-10 w-[140%] h-[120%] bg-gradient-to-br from-[#635bff] via-[#a380ff] to-[#ffb6ff] opacity-90"
              style={{
                borderRadius: "50% 50% 0 0 / 15% 15% 0 0",
                transform: "skewY(12deg)",
              }}
            ></div>

            {/* PERFORMANCE CLASS CARD */}
            <div className="absolute left-10 top-10 w-[260px] bg-white rounded-sm shadow-2xl p-6 z-40 border border-white/50">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center">
                  <div className="w-5 h-5 rounded-full border-[3px] border-[#635bff]"></div>
                </div>
                <div>
                  <p className="text-[14px] font-extrabold text-[#1a1f36]">
                    Performance 3ème A
                  </p>
                  <p className="text-[11px] text-gray-400 font-medium tracking-tight">
                    Trimestre 2 - 2024
                  </p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-bold text-[#1a1f36] mb-0.5">
                    Moyenne de classe
                  </p>
                  <p className="text-[10px] text-gray-400 font-medium tracking-tight">
                    12.45 / 20
                  </p>
                </div>
                <div className="space-y-2">
                  <p className="text-[9px] font-bold text-[#1a1f36] uppercase tracking-widest flex items-center gap-1.5 opacity-80">
                    <svg
                      width="10"
                      height="10"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                    </svg>
                    Taux de remplissage des notes
                  </p>
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-[90%] bg-gradient-to-r from-[#635bff] via-[#ff8cfb] to-[#ffdecb]"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* CHART CARD (Moyenne Evolution) */}
            <div className="absolute left-10 bottom-6 w-[280px] bg-white rounded-sm shadow-2xl p-6 z-30 border border-white/50">
              <p className="text-[10px] font-bold text-gray-400 mb-1 tracking-tight">
                Évolution des moyennes générales
              </p>
              <p className="text-[18px] font-extrabold text-[#1a1f36] mb-6">
                +1.2 pts (vs An dernier)
              </p>
              <div className="flex items-end justify-between h-28 gap-[3px]">
                {[
                  30, 45, 25, 60, 40, 80, 50, 65, 35, 90, 60, 100, 55, 85, 45,
                  75, 50, 95, 65, 70, 45, 80,
                ].map((h, i) => (
                  <div
                    key={i}
                    className="bg-[#635bff] w-full rounded-t-[1px]"
                    style={{ height: `${h}%`, opacity: 0.3 + h / 150 }}
                  ></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StripeSolutions;
