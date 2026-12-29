// Traducerea poveștii. Fotografiile și așezarea vin din poveste.ts; aici stau doar textele, în aceeași ordine.
import { capitole as romana, type Capitol } from './poveste';

interface Traducere {
  nume: string;
  titlu: string;
  poze: { alt: string; explicatie?: string }[];
  text: string[];
  citat?: { text: string; autor?: string };
}

const engleza: Record<string, Traducere> = {
  satul: {
    nume: 'The village',
    titlu: 'Wings of the village',
    poze: [{ alt: 'Four of the sisters as children, old photograph' }, { alt: 'The sisters as little girls by the fence of their house, old photograph' }],
    text: [
      'The Osoianu Sisters still remember fondly how their mother cut slices for them from the same round loaf and they all ate at one table. Above all they remember her taking the bread out of the oven, and how they savoured it with a handful of mulberries. Those moments move them to tears every time they cross the threshold of their parents’ house. When they come home, before they go in through the gate, they are met by the crucifix their mother made, and their thoughts fly to their parents, the guardian angels who give them wings to go on.',
      'The five daughters of the family have always stuck together, and their admirers see them that way too. The first three girls, Ileana, Iulia and Valentina, were born two years and four months apart. Romela and Maria came into the world three years apart. They all went to the music school in the village of Horești, Fălești, a branch of the district music school. Ileana and Romela studied the bayan, a button accordion, Iulia and Valentina the accordion, and Maria the violin. Once they had begun to play, they listened to the music programmes on Radio Iași and accompanied themselves. They would go out to the ridge and sing, and for all the neighbours it was pure enchantment.',
      'In 2010 the singers opened the Osoianu Sisters museum in their home village. Its collection is extremely rich: the family’s belongings, the instruments they used to play, a loom, their parents’ wedding clothes and many other tools given by the villagers. It was hard for them to part with all this dowry of their childhood, and they felt it should not be scattered.',
      'The Osoianu Sisters have carried the name of Horești all over the country and all over the world, but they always love to return to the ridge where they set out in life, where they could hear the bells from across the Prut. That is where they enjoyed the traditions as little girls, and guests who came to the Fălești district were brought to visit Horești. In their childhood the village was full of people. Everyone was friendly, and the fences, woven from twigs, were so low that you could easily hop over the stile. The girls knew, as the old custom goes, that before the great feasts of the year the fences had to be whitewashed, the coloured bands painted along the walls, and everything in the yard put in order, just as in the house.',
      'The people of their village have always strictly observed all the important feasts of the year, events that brought the whole community together. Every household freshened up its yard, and that spirit united them. On the feast day of the village church the Osoianu family expected their relatives, and even though there were many of them, there was room for everyone, so the celebration lasted into the next day. The men wore white holiday shirts, and the children put on new sandals and white socks. Even though they had very little, their mother did her best to make each of them a new dress every year.',
      'Their house faced Romania. Every evening a great many children gathered on the bench by the gate. One neighbourhood had as many children as a school class, for every family had about six. They were many and they were noisy. In those childhood years the sisters never thought they would one day sing folklore. They sang Russian songs, Ukrainian songs, anything they heard on the radio. Their dream was to sing pop music in flared trousers, as the fashion was. Today the Osoianu Sisters sing with rock bands too, so we can say that dream came true. Not for nothing do people say: “Be careful what you wish for, it might come true.”',
    ],
  },
  familia: {
    nume: 'The family',
    titlu: 'Family notes',
    poze: [{ alt: 'Framed photograph of the sisters playing the accordion' }],
    text: [
      'The word that best describes the relationship between the five sisters is friendship. One or two of them would usually clean the house while another two went to gather leaves, because their mother raised silkworms. But if they had studying to do, their mother excused them from work. Their studies and their instruments came first. Even so, they were not lazy. The best part was when they made mistakes as they played, and their mother, who had no musical training, would say: “Play it again, you didn’t play it right.”',
      'Their mother had a great dream: to become a dancer, a ballerina. She loved dancing, but her father told her that first of all she had to get married, and after that she could go to ballet. It was not to be. The cares of life came at once, they built the house, the children arrived, and she put her great passion out of her mind. The girls’ father was chosen to attend the theological school in Iași. He got into a cart to go to school in Iași, but on the way he jumped out and came back home. Boys were chosen for their voice, looks and bearing. He had a very resonant voice, which carried from the edge of the ridge.',
      'What the Osoianu Sisters remember is that their parents got along wonderfully. They were a couple to admire, and they treated each other with special respect. They called each other “mata”, a respectful form of “you”, and never used the familiar one. The singers’ own children have inherited this way of addressing their mothers. The power of example is very great, and sometimes it is worth more than words. As children, the sisters thought their parents never quarrelled, but they surely had their moments too, just not in front of the children.',
      'Their parents gave them a very warm home, but the girls were well behaved too. If someone came to visit, they played on top of the big oven so quietly that nobody heard them. They got up to mischief as well, but when guests came they kept out of their business. They had no toys, but they made dolls from scraps of cloth and corn husks. They loved the way their mother told them stories! In summer she sewed at the machine and they listened, but of course they had to do the chores around the house too. That was the condition.',
      'The Osoianu Sisters grew up with the programmes of Romanian Television. It was part of who they were. From their home they could hear the weddings across the Prut. When they were little, their grandfather, “tătuca”, told them how he used to load his cart with watermelons and go to Iași to sell them. They say they were lucky with their parents, who gave them no dowry but invested in instruments and in their musical education. There were times when they had to sell an ox to buy an accordion, which cost 800 roubles. From an early age Ileana played the accordion at weddings and christening parties. She was also the first of them to appear on television, at first with the Fălești orchestra. She was 14.',
    ],
  },
  drumul: {
    nume: 'The road',
    titlu: 'Song of the road',
    poze: [{ alt: 'Three of the sisters as schoolgirls, old photograph' }],
    text: [
      'Their first appearance as a family was at the “Festival of Family Dynasties”, organised at the National Palace by Tudor Colac. Their mother, father and brother sang, and the girls accompanied them on their instruments. Ileana was in the 8th grade and wanted to be an artist. She thought to herself that if her father took her diplomas to Chișinău, she would be accepted. No sooner said than done. Her father took the diplomas and went to the Philharmonic to look for Nicolae Sulac. Of course he did not find him, but at least he tried.',
      '“We sing folklore in its pure form,” say the Osoianu Sisters, and that is the secret that recommends them to audiences. Wishing to bring musical families from all over the republic out of obscurity, they founded the National Festival “La izvorul Osoiencelor” (At the Osoianu Sisters’ Spring), an event that once every two years lifts us out of the everyday and brings us closer to tradition. It encourages families who sing to prepare and come before an audience. The festival’s 6th edition took place in the summer of 2023, right in front of their parents’ house.',
      'Visitors to the Osoianu Sisters’ museum in Horești, Fălești, can also see tătuca’s cottage, built in just one month by their grandfather’s own hands. It is a small house with low ceilings, but the icon has its place in the corner, and good understanding between people always mattered there. Their mother, grandparents and great-grandfather smile from the photographs on the walls, the roots that feed these five links of the family with creative power. Their parents, Profira and Constantin, loved song dearly. The proof is in the instruments that once filled their house and are kept with reverence to this day. They spread the word through the village that there is a museum of the Osoianu Sisters, and even now local people bring here everything they no longer need around the yard.',
      'They left home one by one. Ileana, the eldest, went first and opened the way for the others. She enrolled at the College of Music in Bălți to study the bayan. Valentina woke up every morning daydreaming of leaving to study too. She saw how Ileana brought them sweets and had beautiful photographs, and she dreamed of the day she would follow her. Valentina and Iulia also came to Bălți, but to the music faculty of the Pedagogical Institute.',
      'Maria has an interesting story. She studied for a year at the Institute in Bălți. That same year “Tălăncuța” was founded, and she wanted to join the ensemble. They would not release her papers before graduation, but she chose to drop out anyway and leave for Chișinău. She worked for a year and then returned to the Institute. Her father did not like Maria’s decision, because he could not understand how anyone could leave their studies to sing with “Tălăncuța”. Valentina was working in Lipcani, where she had been assigned after university. She worked for a year at the Pedagogical School in Lipcani, and in the second year, when she wanted to transfer to Chișinău, she was not allowed to either. She was dismissed for not turning up for work.',
    ],
  },
  talancuta: {
    nume: 'Tălăncuța',
    titlu: 'The heart of “Tălăncuța”',
    poze: [
      { alt: 'The Osoianu Sisters in embroidered blouses with their family, black-and-white photograph' },
      { alt: 'Singers from “Tălăncuța” at a well, in embroidered blouses', explicatie: '“Tălăncuța” in “Cântece folclorice”, Telefilm-Chișinău, 1983' },
    ],
    text: [
      'The Osoianu Sisters from Horești are “the heart of Tălăncuța”, Andrei Tamazlâcaru used to say. Back in the Soviet period, they were the first who dared to bring Easter songs and carols to the stage, the first to put this national treasure before an audience.',
      'They made sacrifices to get to “Tălăncuța”, and they took them on with full responsibility and courage. At first they risked a lot, because in Chișinău they had nothing: no jobs and nowhere to live. They lived in rented rooms and found it very hard. They were lucky to have Tamara Ciobanu, who gave them references, and they were taken on. They started out at music studios in schools, which belonged to the Union of Musicians. Otherwise no one would have hired them, because they had no residence permit. They earned 47 roubles each, paid 25 in rent and tried to survive on the rest. They do not like to recall that time, because it was very hard, but the memory of the shows and recordings remains.',
      'Ileana Osoianu’s meeting with Andrei Tamazlâcaru was the moment that set everything in motion for all the sisters, and for the founding of “Tălăncuța” too, as she was one of its first soloists. In 1980 Ileana met him in the courtyard of the Institute of Arts. She was playing with the orchestra “Mărțișor”, where she had met Ion, her future husband and Andrei Tamazlâcaru’s brother. She played the bayan and sang, and Ion asked Andrei to listen to her. The first song Andrei Tamazlâcaru gave her to learn was “Doina ciobanului” (The Shepherd’s Doina).',
      'He told her to listen to it, learn it and, in the meantime, find some more girls from the Institute of Arts. She found a few from choral conducting. They came to a few lessons and stopped there, because they did not understand what was being asked of them. After Ileana learned “Doina ciobanului”, Andrei suggested “Miorița”, “Ciobănelul” and other old songs, and that was when she told him she had sisters who sang. That is how they were brought together, and they managed to keep going. In effect, the phenomenon known today as “Tălăncuța” began with the Osoianu Sisters.',
      'Every evening they went to Ileana at the Institute, where the classrooms were large and free, and they loved rehearsing. Then they walked down Pushkin Street, the trees in leaf, young and carefree, to Tamazlâcaru’s, and sang him what they had learned, and he gave them advice. He never told them that what they were doing was wrong. Here and there he urged them to change something and suggested different versions. Or he gave them a song to hear as the village singer sang it, and asked them to perform it as they saw fit. At the end, after listening to them, he would say: “You cast a spell on these songs, I don’t know what you do to them.”',
      '“Tălăncuța” gave its first concerts at the Writers’ Union. A literary circle met every Thursday. There was no programme without the Osoianu Sisters. Then the other members of “Tălăncuța” began to join. They rehearsed separately, because that was how Andrei Tamazlâcaru worked. He was ready to hear them at the Union of Musicians whenever they needed advice. But, as he used to say, the best rehearsals were the performances on stage.',
      'They made their recordings at the Moldova 1 studio. Everything was recorded live, as in a performance. They would sing a six-minute song a cappella and had to stay in key. Rehearsing helped the five sisters enormously. They rehearsed every day. And how many costumes they carried! They were the core of “Tălăncuța”, but the boys kept changing, and they never knew which one would come to the concert. So they picked up the costumes from the Institute of Arts in big bags and brought them to the boys.',
    ],
    citat: {
      text: 'We remember one of our first shows at the Green Theatre, where we sang some spring invocations with the text ‘Cocostârcul’ (The Stork), which went: ‘Stork, stork, have you seen my mother at the market? I saw her in Galați, eating bread and sausage.’ But because it was still the Soviet regime, Mr Tamazlâcaru got into serious trouble over these lines. They threw us off the stage, because they did not understand what this promotion of Romanian identity was about. We sang the carol ‘La poartă la Ștefan Vodă’ (At Prince Stephen’s Gate), and that caused serious trouble too. But you should know that we didn’t realise it at the time, so we got over these obstacles more easily.',
      autor: 'The Osoianu Sisters',
    },
  },
  astazi: {
    nume: 'Today',
    titlu: 'Folklore, carried forward',
    poze: [{ alt: 'The Osoianu Sisters today, in front of the woven rug in the best room of the house' }],
    text: [
      'They have kept going to this day with the same enthusiasm as ever. If you have this responsibility in your blood, nobody can change you, say the Osoianu Sisters. In 1984 a folk movement began that set out to restore the value of ancestral traditions and customs. The folk studio “Iedera” has promoted, and still promotes, the value and authenticity of Romanian folklore both in the Republic of Moldova and beyond its borders.',
      'The Osoianu Sisters, who placed great hopes in creating this studio, have devoted their years to the children, who learn folk poetry and song with great inspiration. The fruit of this unbroken work is their knowledge of a wide folk repertoire: songs for dandling children, carols, shepherds’ songs, New Year plough songs, Easter songs, doinas and humorous songs. They say it was good to have their work with the groups of children, but their voices suffered, because they pushed them to the limit.',
      'In recent years the Osoianu Sisters have been more and more in demand for musical fusions and projects with rock and pop groups, so their music also reaches a different, younger audience. They never imagined that a time would come when the authentic folklore they have always promoted with such reverence would be sought after by Loredana Groza, “Zdob și Zdub”, “Subcarpații”, “Play Station”, “Alex Calancea Band” and “Ethno Republic”. The first time Loredana called them, they thought it was a prank. In the end they had three shows at the Sala Palatului in Bucharest. Their voices have different colours, but together they fit. On stage they appear in a certain order, which they try to keep.',
      'The Osoianu Sisters usually work with texts from folklore collections, which young people today rarely do. Valentina is the one who finds the beauty in these songs. There is a book, “Culegeri de folclor din Basarabia” (Folklore Collections from Bessarabia), that every student at the Academy of Arts knows. Yet once the sisters sing the songs, everyone asks where they found them, and when they show them the book, they are amazed. You have to know how to read between the lines and have an instinct for a good song.',
      'This is what defines the five sister voices of our people: Ileana, Iulia, Valentina, Romela and Maria Osoianu. They stayed with traditional song and perhaps did not gain great material wealth, but in spirit they have kept an aura of beauty, of the soul of their people.',
    ],
    citat: {
      text: 'I like the more archaic form of folklore, the way the Osoianu Sisters perform it. They have an important history of musical fusions behind them, and that is why I wanted to make not just one song with them, but an album with a common thread, to illustrate a human life through music. People of the younger generation who are only now discovering them are amazed, and this name will certainly be talked about for many years to come.',
    },
  },
};

export const capitole: Capitol[] = romana.map((c) => {
  const e = engleza[c.id];
  return {
    ...c,
    ...e,
    poze: c.poze.map((p, i) => ({ ...p, ...e.poze[i] })),
    citat: c.citat && { ...c.citat, ...e.citat },
  };
});
