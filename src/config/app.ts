/** Identité de l'application. index.html et package.json ne peuvent pas importer ce fichier : leur valeur est écrite en dur. */
export const APP_NAME = 'SIGPAP'
export const APP_NAME_LONG = 'Système Informatisé de Gestion Prévisionnelle des Carrières des Agents Publics'
export const APP_VERSION = '2.0'

/** Interrupteur d'affichage des « Intégrations » (menu, route, listes, calendrier, tableau de bord).
 *  false = masqué (présentation) ; true = tout réapparaît. Aucune donnée ni aucun code n'est supprimé. */
export const afficherIntegration = false

/** Interrupteur d'affichage de la « Fenêtre » (mois avant / après) sur les écrans d'échéances.
 *  false = masquée (une seule ligne : critère + intervalle de dates) ; true = elle réapparaît.
 *  Masquée, la fenêtre configurée par l'administrateur s'applique toujours. Rien n'est supprimé. */
export const afficherFenetre = false
