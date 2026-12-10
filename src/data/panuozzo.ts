// « Panuozzo by Slice » (accueil, sous la pizza du mois) : les sandwichs en pâte à pizza,
// vendus uniquement sur le profil Uber Eats « Panu Gang – Panuozzo By Slice » (boutique Carnot),
// en livraison ou à emporter. Section informative : pas de prix (ceux d'Uber Eats peuvent changer),
// pas d'ajout à « Ma commande » ; chaque sandwich et le bouton mènent à la page Uber Eats.
// Photos : celles de la fiche Uber Eats (660 × 440) en attendant le shooting, dans src/assets/menu/panuozzo/.

export type Panuozzo = {
  name: string;
  description: string;
  photo: string; // nom du fichier dans src/assets/menu/panuozzo/, sans extension
};

export const panuozzo = {
  title: 'Panuozzo by Slice',
  intro: 'Notre pâte à pizza devient le pain. Six sandwichs chauds, garnis comme nos pizzas.',
  note: 'Uniquement sur Uber Eats, en livraison ou à emporter.',
  uberEats: 'https://www.ubereats.com/fr/store/panu-gang-%E2%80%93-panuozzo-by-slice/JAdhN-x-Uwaq4In9orNLFg',
  items: [
    {
      name: 'Parrain',
      description: 'Crème de truffe, pastrami de bœuf halal, stracciatella, roquette, huile d’olive, parmesan',
      photo: 'parrain',
    },
    { name: 'Cheesy', description: 'Sauce tomate, mozzarella, chèvre, gorgonzola, origan', photo: 'cheesy' },
    { name: 'Sweet', description: 'Crème fraîche, chèvre, mozzarella, miel, noix, roquette', photo: 'sweet' },
    {
      name: 'Verde',
      description: 'Pesto genovese, jambon de dinde halal, roquette, stracciatella, parmesan, huile d’olive',
      photo: 'verde',
    },
    {
      name: 'Boss',
      description: 'Pesto rosso, mozzarella, poulet mariné Tex Mex, poivron grillé, roquette, oignons rôtis, miel pimenté',
      photo: 'boss',
    },
    {
      name: 'Savoyard',
      description: 'Crème fraîche, mozzarella, poitrine fumée, raclette, oignons rôtis, ciboulette',
      photo: 'savoyard',
    },
  ] satisfies Panuozzo[],
};
