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
        title: "BK Brejk - visual identity",
        titleSr: "BK Brejk - vizuelni identitet",
        category: "Logo",
        year: "2024",
        client: "BK Brejk",
        description:
            "Visual identity for a billiards club featuring a strong geometric symbol.",
        descriptionSr:
            "Vizuelni Identitet bilijar kluba sa snažnim geometrijskim znakom.",
        image: brejkBlack,
        color: "#25170f",
    },
    {
        id: "ajkula",
        title: "Shark - mural concept",
        titleSr: "Ajkula - mural ideja",
        category: "Poster",
        year: "2024",
        client: "Lični projekat",
        description:
            "Experimental graffiti composition inspired by marine predators.",
        descriptionSr: "Grafit kompozicija inspirisana morskim predatorima.",
        image: ajkula,
        color: "#4b5969",
    },
    {
        id: "panther",
        title: "Wakanda Forever - poster",
        titleSr: "Wakanda Forever - poster",
        category: "Poster",
        year: "2023",
        client: "Lični projekat",
        description:
            "Illustrated fan poster based on geometric and organic forms.",
        descriptionSr:
            "Ilustrovani fan poster zasnovan na geometrijskim i organskim oblicima.",
        image: panther,
        color: "#6e1f75",
    },
    {
        id: "brejk-instagram",
        title: "Brejk - tournament post",
        titleSr: "Brejk - turnirska objava",
        category: "Poster",
        year: "2024",
        client: "BK Brejk",
        description:
            "Tournament Instagram visual with clearly emphasized information hierarchy.",
        descriptionSr:
            "Instagram vizuel turnira sa jasnim hijerarhijski istaknutim informacijama.",
        image: brejkInstagram,
        color: "#1d6b70",
    },
    {
        id: "brejk-pikado",
        title: "Darts tournament - post",
        titleSr: "Pikado turnir - objava",
        category: "Poster",
        year: "2024",
        client: "BK Brejk",
        description:
            "Promotional poster for a darts tournament in an energetic visual style.",
        descriptionSr:
            "Promotivni poster za pikado turnir u energičnom vizuelnom stilu.",
        image: brejkPikado,
        color: "#1d6b70",
    },
    {
        id: "brejk-street",
        title: "Brejk - outdoor advertisement",
        titleSr: "Brejk - ulična reklama",
        category: "Poster",
        year: "2024",
        client: "BK Brejk",
        description: "Wide-format advertising composition for a sports venue.",
        descriptionSr:
            "Širokoformatna reklamna kompozicija za sportski prostor.",
        image: brejkStreet,
        color: "#4a2914",
    },
    {
        id: "english-front",
        title: "Online German - flyer",
        titleSr: "Online nemački - flajer",
        category: "Visit Card",
        year: "2024",
        client: "Obrazovna ponuda",
        description:
            "Front side of an informational flyer for online German lessons.",
        descriptionSr:
            "Prednja strana informativnog flajera za online časove nemačkog jezika.",
        image: englishFront,
        backImage: englishBack,
        color: "#7b3fc1",
    },
    {
        id: "leisure",
        title: "Leisure Scroll - logo",
        titleSr: "Leisure Scroll - logotip",
        category: "Logo",
        year: "2024",
        client: "Leisure Scroll",
        description:
            "Modern logo with a stylized symbol and typographic identity.",
        descriptionSr:
            "Moderni logo sa stilizovanim simbolom i tipografskim identitetom.",
        image: leisure,
        color: "#181818",
    },
    {
        id: "lider",
        title: "Lider Fences - logo",
        titleSr: "Lider Ograde - logotip",
        category: "Logo",
        year: "2024",
        client: "Lider Ograde",
        description:
            "Logo identity with a strong monogram and industrial character.",
        descriptionSr:
            "Logo identitet sa snažnim monogramom i industrijskim karakterom.",
        image: lider,
        color: "#1d1d1d",
    },
    {
        id: "mobi",
        title: "Mobi Crane - logo",
        titleSr: "Mobi Kran - logotip",
        category: "Logo",
        year: "2024",
        client: "Mobi Kran",
        description:
            "Masthead logo for lifting and heavy-load transport services.",
        descriptionSr:
            "Masthead logo za usluge dizanja i transporta teških tereta.",
        image: mobi,
        color: "#151515",
    },
    {
        id: "alas",
        title: "Alas S Fish Shop - flyer",
        titleSr: "Ribarnica Alas S - flajer",
        category: "Poster",
        year: "2024",
        client: "Ribarnica Alas S",
        description:
            "Promotional flyer with clear offers and ordering information.",
        descriptionSr:
            "Promotivni flajer sa jasnim ponudama i narudžbenim informacijama.",
        image: alas,
        color: "#3a1a11",
    },
    {
        id: "goodfellas-front",
        title: "GoodFellas - voucher",
        titleSr: "GoodFellas - vaučer",
        category: "Packaging",
        year: "2024",
        client: "GoodFellas",
        description:
            "Front side of a voucher featuring precise illustration and bold typography.",
        descriptionSr:
            "Prednja strana vaučera sa preciznom ilustracijom i bold tipografijom.",
        image: goodfellasFront,
        backImage: goodfellasBack,
        color: "#c59a45",
    },
    {
        id: "kika-front",
        title: "Kika - voucher",
        titleSr: "Kika - vaučer",
        category: "Packaging",
        year: "2024",
        client: "Kika",
        description: "Front side of a charity voucher with a compact layout.",
        descriptionSr:
            "Prednja strana humanitarnog vaučera sa kompaktnim layoutom.",
        image: kikaFront,
        backImage: kikaBack,
        color: "#e5b950",
    },
    {
        id: "stop-wrap",
        title: "STOP WRAP - thank-you card",
        titleSr: "STOP WRAP - zahvalnica",
        category: "Poster",
        year: "2025",
        client: "STOP WRAP",
        description:
            "Thank-you card for participation in a sports tournament with a rich visual identity.",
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
