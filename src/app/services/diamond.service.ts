import { Injectable, computed } from '@angular/core';
import { Diamond } from '../models/diamond.models';

@Injectable({
  providedIn: 'root'
})
export class DiamondService {

  // Tableau Json qui contient la liste des diamants
  private diamondsData : Diamond[] = [
    {
      "_id": "1",
      "name": "Aigue-marine",
      "image": "./img/aquamarine.png",
      "description": "Une pierre cristalline évoquant la clarté de l'eau de mer. Très prisée en haute joaillerie.",
      "mohsValue": 7,
      "priceMin": 500,
      "priceMax": 5000,
      "color": "Bleu-vert",
      "symbolism": "Calme, sérénité et fidélité. Offrir une aigue-marine, c'est promettre une relation apaisée et transparente, comme l'eau pure d'un océan.",
      "occasion": "anniversaire",
      "giftIdeas": [
        "Pendentif goutte d'eau en or blanc, pour rappeler la sérénité et la transparence",
        "Bague fine avec aigue-marine ovale, idéale pour un anniversaire doux et personnel",
        "Boucles d'oreilles pendantes en aigue-marine, symbole d'élégance calme",
        "Bracelet délicat avec petite aigue-marine, cadeau discret de fidélité",
        "Médaillon gravé avec aigue-marine, pour célébrer une relation apaisée"
      ]
    },
    {
      "_id": "2",
      "name": "Taaffeite",
      "image": "./img/taaffeite.png",
      "description": "L'une des pierres les plus rares au monde, souvent confondue avec le spinelle.",
      "mohsValue": 8,
      "priceMin": 1500,
      "priceMax": 25000,
      "color": "Lavande",
      "symbolism": "Rareté et mystère. Choisir une taaffeite, c'est dire à l'autre qu'il ou elle est unique au monde — aussi rare et précieux qu'un trésor introuvable.",
      "occasion": "cadeau",
      "giftIdeas": [
        "Bague de collection en taaffeite, pour offrir une pièce vraiment unique",
        "Pendentif solitaire en or rose, parfait pour mettre en valeur sa rareté lavande",
        "Boucles d'oreilles minimalistes en taaffeite, cadeau élégant et mystérieux",
        "Bracelet fin avec taaffeite centrale, pour une attention rare mais facile à porter",
        "Pendentif gravé sur mesure, symbole d'un cadeau personnel et précieux"
      ]
    },
    {
      "_id": "3",
      "name": "Rubis",
      "image": "./img/rubis.png",
      "description": "Une pierre précieuse d'un rouge intense, symbole de passion et de courage. Variété de corindon, elle est l'une des gemmes les plus rares.",
      "mohsValue": 9,
      "priceMin": 10000,
      "priceMax": 15000,
      "color": "Rouge",
      "symbolism": "Passion, amour et courage. Le rouge du rubis brûle comme un feu intérieur. Il symbolise un amour ardent, intense, qui ne s'éteint jamais.",
      "occasion": "saint-valentin",
      "giftIdeas": [
        "Bague rubis en forme de coeur, déclaration passionnée pour la Saint-Valentin",
        "Pendentif rubis entouré de diamants, symbole d'amour intense",
        "Boucles d'oreilles puces en rubis, élégantes et romantiques",
        "Bracelet en or jaune avec rubis, pour rappeler la force du lien amoureux",
        "Bague vintage rubis cabochon, idéale pour un amour audacieux et chaleureux"
      ]
    },
    {
      "_id": "4",
      "name": "Saphir",
      "image": "./img/saphir.png",
      "description": "Célèbre pour son bleu profond et velouté. Le saphir appartient à la famille des corindons et représente la sagesse et la loyauté.",
      "mohsValue": 9,
      "priceMin": 4000,
      "priceMax": 6000,
      "color": "Bleu profond",
      "symbolism": "Sagesse, loyauté et confiance. Porté par les rois et les reines, le saphir incarne un amour digne et durable — celui qui résiste à l'épreuve du temps.",
      "occasion": "mariage",
      "giftIdeas": [
        "Bague saphir et diamants, symbole de loyauté pour un mariage durable",
        "Pendentif saphir ovale en or blanc, élégant et intemporel",
        "Boucles d'oreilles saphir, parfaites pour accompagner une tenue de cérémonie",
        "Bracelet tennis avec saphirs, rappel discret de confiance et d'engagement",
        "Bague trilogie saphir-diamant-saphir, pour représenter passé, présent et futur"
      ]
    },
    {
      "_id": "5",
      "name": "Diamant",
      "image": "./img/diamond.jpg",
      "description": "La pierre la plus dure connue sur Terre. Composé de carbone pur, le diamant est prisé pour son éclat inégalé et sa symbolique d'éternité.",
      "mohsValue": 10,
      "priceMin": 15000,
      "priceMax": 30000,
      "color": "Blanc / Transparent",
      "symbolism": "Éternité, pureté et invincibilité. Le diamant est incassable comme un amour véritable. Il symbolise un engagement pour toujours — rien ne peut le briser.",
      "occasion": "fiancailles",
      "giftIdeas": [
        "Bague solitaire diamant, le classique des fiançailles et de l'engagement",
        "Bague halo en diamant, pour symboliser un amour lumineux et durable",
        "Pendentif diamant solitaire, cadeau raffiné autour de l'éternité",
        "Boucles d'oreilles diamants, intemporelles pour célébrer une grande promesse",
        "Bracelet tennis en diamants, symbole élégant d'un lien qui dure"
      ]
    },
    {
      "_id": "6",
      "name": "Moissanite",
      "image": "./img/moissanite.jpg",
      "description": "Rare à l'état naturel, elle rivalise avec le diamant par sa dureté et son éclat.",
      "mohsValue": 10,
      "priceMin": 500,
      "priceMax": 2000,
      "color": "Blanc brillant",
      "symbolism": "Modernité et accessibilité. Née des étoiles, la moissanite rappelle que l'amour n'a pas besoin de fortune pour briller. Un choix conscient et lumineux.",
      "occasion": "fiancailles",
      "giftIdeas": [
        "Bague solitaire moissanite, brillante et moderne pour des fiançailles accessibles",
        "Bague hexagonale en moissanite, parfaite pour un style contemporain",
        "Pendentif étoile en moissanite, clin d'oeil à son origine céleste",
        "Boucles d'oreilles moissanite, lumineuses sans dépasser le budget",
        "Bracelet fin serti de moissanites, symbole d'un amour conscient et durable"
      ]
    },
  ];

  // mise en place d'une fonction qui recupère la liste entière des diamants
  getAllDiamonds(): Diamond[]{
    return this.diamondsData;
  }

  // fonction qui va rechercher un diamant spécifique selon son ID et retourne undifined si l'id n'existe pas
  getDiamondById(id : string): Diamond | undefined {
    return (this.diamondsData.find(
      (diamond)=> diamond._id ===id)
    )
  }
}
