import brejkBlack from "../images/work/BK Brejk Crna bez kugli.jpg";
import ajkula from "../images/work/ajkula-grafit-ideja.jpg";
import panther from "../images/work/black-panther-wakanda-forever-plakat.jpg";
import brejkInstagram from "../images/work/brejk-instagram-ad.jpg";
import brejkPikado from "../images/work/brejk-pikado-instagram-reklama.jpg";
import brejkStreet from "../images/work/brejk-ulicna-reklama.jpg";
import englishFront from "../images/work/english-classroom-flajer.jpg";
import englishBack from "../images/work/english-classroom-flajer-back.jpg";
import leisure from "../images/work/leisure-scroll-logo.png";
import lider from "../images/work/lider-logo.jpg";
import mobi from "../images/work/mobi-kran-draft3-logo.jpg";
import alas from "../images/work/ribarnica-alas-s-plakat.jpg";
import goodfellasFront from "../images/work/vaucer-humanitarni-goodfellas.jpg";
import goodfellasBack from "../images/work/vaucer-humanitarni-goodfellas-back.jpg";
import kikaFront from "../images/work/vaucer-humanitarni-kika-draft2.jpg";
import kikaBack from "../images/work/vaucer-humanitarni-kika-draft2-back.jpg";
import stopWrap from "../images/work/zahvalnica-stopnwrap.jpg";

const assetSrc = (asset) => (typeof asset === "string" ? asset : asset?.src);

let works = [
    {
        id: "brejk-black",
        title: "BK Brejk — identitet",
        category: "Logo",
        year: "2024",
        client: "BK Brejk",
        description:
            "Klasifikovan identitet bilijarske sale sa snažnim geometrijskim znakom.",
        descriptionSr:
            "Klasifikovan identitet bilijarske sale sa snažnim geometrijskim znakom.",
        image: brejkBlack,
        color: "#25170f",
    },
    {
        id: "ajkula",
        title: "Ajkula — mural ideja",
        category: "Poster",
        year: "2024",
        client: "Lični projekat",
        description:
            "Eksperimentalna grafit kompozicija inspirisana morskim predatorima.",
        descriptionSr:
            "Eksperimentalna grafit kompozicija inspirisana morskim predatorima.",
        image: ajkula,
        color: "#4b5969",
    },
    {
        id: "panther",
        title: "Wakanda Forever",
        category: "Poster",
        year: "2023",
        client: "Lični projekat",
        description:
            "Ilustrovani fan poster zasnovan na geometrijskim i organskim oblicima.",
        descriptionSr:
            "Ilustrovani fan poster zasnovan na geometrijskim i organskim oblicima.",
        image: panther,
        color: "#6e1f75",
    },
    {
        id: "brejk-instagram",
        title: "Brejk — turnirska objava",
        category: "Poster",
        year: "2024",
        client: "BK Brejk",
        description:
            "Instagram vizuel turnira sa jasnim hijerarhijski istaknutim informacijama.",
        descriptionSr:
            "Instagram vizuel turnira sa jasnim hijerarhijski istaknutim informacijama.",
        image: brejkInstagram,
        color: "#1d6b70",
    },
    {
        id: "brejk-pikado",
        title: "Pikado turnir",
        category: "Poster",
        year: "2024",
        client: "BK Brejk",
        description:
            "Promotivni poster za pikado turnir u energičnom vizuelnom stilu.",
        descriptionSr:
            "Promotivni poster za pikado turnir u energičnom vizuelnom stilu.",
        image: brejkPikado,
        color: "#1d6b70",
    },
    {
        id: "brejk-street",
        title: "Brejk — ulična reklama",
        category: "Poster",
        year: "2024",
        client: "BK Brejk",
        description: "Širokoformatna reklamna kompozicija za sportski prostor.",
        descriptionSr:
            "Širokoformatna reklamna kompozicija za sportski prostor.",
        image: brejkStreet,
        color: "#4a2914",
    },
    {
        id: "english-front",
        title: "Online nemački — flajer",
        category: "Visit Card",
        year: "2024",
        client: "Obrazovna ponuda",
        description:
            "Prednja strana informativnog flajera za online časove nemačkog jezika.",
        descriptionSr:
            "Prednja strana informativnog flajera za online časove nemačkog jezika.",
        image: englishFront,
        backImage: englishBack,
        color: "#7b3fc1",
    },
    {
        id: "leisure",
        title: "Leisure Scroll",
        category: "Logo",
        year: "2024",
        client: "Leisure Scroll",
        description:
            "Moderni logo sa stilizovanim simbolom i tipografskim identitetom.",
        descriptionSr:
            "Moderni logo sa stilizovanim simbolom i tipografskim identitetom.",
        image: leisure,
        color: "#181818",
    },
    {
        id: "lider",
        title: "Lider Ogradе",
        category: "Logo",
        year: "2024",
        client: "Lider Ograde",
        description:
            "Logo identitet sa snažnim monogramom i industrijskim karakterom.",
        descriptionSr:
            "Logo identitet sa snažnim monogramom i industrijskim karakterom.",
        image: lider,
        color: "#1d1d1d",
    },
    {
        id: "mobi",
        title: "Mobi Kran",
        category: "Logo",
        year: "2024",
        client: "Mobi Kran",
        description:
            "Masthead logo za usluge dizanja i transporta teških tereta.",
        descriptionSr:
            "Masthead logo za usluge dizanja i transporta teških tereta.",
        image: mobi,
        color: "#151515",
    },
    {
        id: "alas",
        title: "Ribarnica Alas S",
        category: "Poster",
        year: "2024",
        client: "Ribarnica Alas S",
        description:
            "Promotivni plakat sa jasnim ponudama i narudžbenim informacijama.",
        descriptionSr:
            "Promotivni plakat sa jasnim ponudama i narudžbenim informacijama.",
        image: alas,
        color: "#3a1a11",
    },
    {
        id: "goodfellas-front",
        title: "GoodFellas vaučer",
        category: "Packaging",
        year: "2024",
        client: "GoodFellas",
        description:
            "Prednja strana vaučera sa preciznom ilustracijom i bold tipografijom.",
        descriptionSr:
            "Prednja strana vaučera sa preciznom ilustracijom i bold tipografijom.",
        image: goodfellasFront,
        backImage: goodfellasBack,
        color: "#c59a45",
    },
    {
        id: "kika-front",
        title: "Kika vaučer",
        category: "Packaging",
        year: "2024",
        client: "Kika",
        description:
            "Prednja strana humanitarnog vaučera sa kompaktnim layoutom.",
        descriptionSr:
            "Prednja strana humanitarnog vaučera sa kompaktnim layoutom.",
        image: kikaFront,
        backImage: kikaBack,
        color: "#e5b950",
    },
    {
        id: "stop-wrap",
        title: "STOP WRAP zahvalnica",
        category: "Poster",
        year: "2025",
        client: "STOP WRAP",
        description:
            "Zahvalnica za učešće i sportski turnir sa bogatim vizuelnim identitetom.",
        descriptionSr:
            "Zahvalnica za učešće i sportski turnir sa bogatim vizuelnim identitetom.",
        image: stopWrap,
        color: "#2b1608",
    },
];

works = works.map((work) => ({
    ...work,
    image: assetSrc(work.image),
    ...(work.backImage ? { backImage: assetSrc(work.backImage) } : {}),
}));

export default works;
