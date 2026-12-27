// The note for each stop. Every line is [text, source]. See template/notes.js for the kinds of source.
(() => {
const V = 'https://www.vatican.va/content/john-paul-ii/en/';
const BIO = 'Vatican biography|https://www.vatican.va/news_services/press/documentazione/documents/santopadre_biografie/giovanni_paolo_ii_biografia_prepontificato_en.html';
const HOME = 'Wadowice town guide|https://wadowice.pl/en/explore/karol-wojtyla-foot-trail/objects/family-home-of-john-paul-ii/';
const WAWEL = 'Wawel Cathedral|https://www.katedra-wawelska.pl/en/?p=12';
const CAMP = 'Auschwitz Museum|https://www.auschwitz.org/en/museum/news/84th-anniversary-of-the-death-of-father-maximilian-kolbe,1785.html';
const MINE = 'EWTN News|https://www.ewtnnews.com/world/europe/the-story-of-polands-majestic-underground-salt-cathedral';
const VICTORY = `1979 homily|${V}homilies/1979/documents/hf_jp-ii_hom_19790602_polonia-varsavia.html`;
const JASNA = `1979 homily|${V}homilies/1979/documents/hf_jp-ii_hom_19790604_polonia-jasna-gora.html`;
const BIRKENAU = `1979 homily|${V}homilies/1979/documents/hf_jp-ii_hom_19790607_polonia-brzezinka.html`;
const WADOWICE = `1999 homily|${V}homilies/1999/documents/hf_jp-ii_hom_19990616_wadowice.html`;
const MERCY = `2002 homily|${V}homilies/2002/documents/hf_jp-ii_hom_20020817_shrine-divine-mercy.html`;
const FAREWELL = `1979 farewell|${V}speeches/1979/june/documents/hf_jp-ii_spe_19790610_polonia-balice-congedo.html`;
const KOLBE = '1983 homily|https://www.ewtn.com/catholicism/library/solemn-concelebration-in-the-city-of-the-immaculate-18-june-1983-26677';
const TATRAS = '1997 news report|https://www.spokesman.com/stories/1997/jun/07/nostalgic-trip-home-for-pontiff-frail-pope-77/';
const GIEWONT = `1997 homily|${V}homilies/1997/documents/hf_jp-ii_hom_19970606_zakopane.html`;
const FAUSTINA = 'Vatican biography of St. Faustina|https://www.vatican.va/news_services/liturgy/saints/ns_lit_doc_20000430_faustina_en.html';
window.NOTES = {
  warsaw: { name: 'Warsaw', period: 'First visit home as pope, June 2, 1979',
    did: [
      ['He celebrated Mass in Victory Square and said that Christ cannot be kept out of human history in any part of the globe.', VICTORY],
      ['He ended with a prayer for the Spirit to descend and "renew the face of the earth, the face of this land."', VICTORY]],
    came: [['The Mass opened his first journey to Poland as pope, which went on to Gniezno, Czestochowa, Krakow and Auschwitz.', `1979 journey|${V}travels/1979/travels/documents/trav_poland-1979.html`]],
    know: [
      ['He spoke before the Tomb of the Unknown Soldier, a stop on the city tour.', VICTORY],
      ['The homily also recalled the 1944 battle for the city, the subject of the Warsaw Rising Museum.', VICTORY],
      ['Victory Square is now Pilsudski Square. A plaque in the pavement and a cross mark the Mass.', 'Pilsudski Square|https://en.wikipedia.org/wiki/Pi%C5%82sudski_Square']] },
  niepokalanow: { name: 'Niepokalanow', period: 'Second visit home as pope, June 18, 1983',
    did: [['He celebrated Mass here, in the "City of the Immaculate" that St. Maximilian Kolbe founded.', KOLBE]],
    came: [['He came eight months after he canonized Kolbe on October 10, 1982, and spoke of that day in the homily.', KOLBE]],
    know: [
      ['Kolbe was arrested at Niepokalanow on February 17, 1941 and deported to Auschwitz on May 29.', CAMP],
      ['He offered his life in place of a fellow prisoner, Franciszek Gajowniczek, and was killed on August 14, 1941.', CAMP]] },
  czestochowa: { name: 'Czestochowa', period: 'First visit home as pope, June 4 to 6, 1979',
    did: [
      ['He came to Jasna Gora as "its first pilgrim Pope".', JASNA],
      ['He entrusted the whole Church to Mary here.', JASNA],
      ['He said that in this place one can hear the heart of the nation beating in the heart of the Mother.', JASNA]],
    came: [['He told the crowd that he had come to this shrine many times before, as a bishop of Poland.', JASNA]],
    know: [['Local belief says St. Luke painted the icon on a table top used by the Holy Family.', 'Tradition']] },
  wadowice: { name: 'Wadowice', period: 'Birth and youth, 1920 to 1938',
    did: [
      ['Karol Wojtyla was born here on May 18, 1920, and baptized on June 20.', BIO],
      ['He finished secondary school here in May 1938. His first student stage performances were in Wadowice too.', BIO],
      ['He came back as pope in 1999 and greeted "the city of my childhood, my family home, the church of my Baptism."', WADOWICE]],
    came: [
      ['His parents, Karol and Emilia, moved into the first-floor flat in 1919 with his older brother Edmund.', HOME],
      ['His mother died in 1929 and his brother in 1932. He and his father moved to Krakow in 1938.', HOME]],
    know: [
      ['The museum is built around the family\'s kitchen, bedroom and living room.', HOME],
      ['Look for the sundial on the church wall: "Time flies, eternity waits."', HOME]] },
  auschwitz: { name: 'Auschwitz', period: 'First visit home as pope, June 7, 1979',
    did: [
      ['He celebrated Mass at Birkenau and knelt at what he called "this Golgotha of the modern world".', BIRKENAU],
      ['He paused before the memorial inscriptions in Hebrew, Russian and Polish.', BIRKENAU]],
    came: [['He had been here many times before. He said it was impossible for him not to come as pope.', BIRKENAU]],
    know: [
      ['St. Maximilian Kolbe was killed in the cellar of Block 11 on August 14, 1941, after two weeks of starvation.', CAMP],
      ['Historians estimate that about 1.1 million people perished in the camp, about 1 million of them Jews.', 'Auschwitz Museum figures|https://auschwitz.org/en/history/auschwitz-and-shoah/the-number-of-victims']] },
  wieliczka: { name: 'Wieliczka', period: 'Visits before he was pope',
    did: [
      ['He visited the mine three times: twice when young and once as a cardinal. He never came as pope.', MINE],
      ['He canonized St. Kinga on June 16, 1999, at Stary Sacz, and spoke of her link with the salt mines of Wieliczka and Bochnia.', `1999 homily|${V}homilies/1999/documents/hf_jp-ii_hom_19990616_stary-sacz.html`]],
    know: [
      ['A statue of him stands in the Chapel of St. Kinga, about 330 feet underground.', MINE],
      ['Relics of St. Kinga and of John Paul II are in the chapel\'s main altar.', MINE],
      ['Kinga is said to have dropped her ring into a salt mine in Hungary, and Polish miners found it here in the first lump of salt.', 'Tradition']] },
  krakow: { name: 'Krakow', period: 'Student, priest and archbishop, 1938 to 1978',
    did: [
      ['He enrolled at the Jagiellonian University in June 1938 to study Polish.', BIO],
      ['Under the occupation he worked in a quarry and then at the Solvay chemical plant, and began secret studies for the priesthood in 1942.', BIO],
      ['He was ordained a priest on November 1, 1946, and said his first Mass the next day in the crypt of St. Leonard at Wawel.', BIO],
      ['He was ordained a bishop in Wawel Cathedral on September 28, 1958, and installed as archbishop there on March 8, 1964.', WAWEL]],
    came: [['He moved here from Wadowice with his father in 1938.', HOME]],
    know: [
      ['At Wawel, look for St. Leonard\'s Crypt, where he offered that first Mass for his parents and brother.', WAWEL],
      ['He visited the cathedral on seven trips as pope, from 1979 to 2002.', WAWEL]] },
  lagiewniki: { name: 'Lagiewniki', period: 'Last visit home, August 17, 2002',
    did: [
      ['He dedicated the Shrine of Divine Mercy and solemnly entrusted the world to Divine Mercy.', MERCY],
      ['He had canonized Sister Faustina on April 30, 2000, and named the Second Sunday of Easter Divine Mercy Sunday.', `2000 homily|${V}homilies/2000/documents/hf_jp-ii_hom_20000430_faustina.html`]],
    came: [['During the occupation he walked to work at the Solvay plant along a road near here, in wooden shoes.', MERCY]],
    know: [
      ['St. Faustina died in Krakow on October 5, 1938, aged 33. Her remains rest in the sanctuary.', FAUSTINA],
      ['The John Paul II Center displays the blood-stained cassock he wore when he was shot in 1981.', 'Krakow In Your Pocket|https://www.inyourpocket.com/krakow/john-paul-ii-centre_89802v']] },
  zakopane: { name: 'Zakopane', period: 'Hikes as archbishop, and a visit as pope on June 6, 1997',
    did: [
      ['He often hiked and skied in this area while he was archbishop of Krakow.', TATRAS],
      ['He celebrated Mass here in 1997, below the ski jump and "at the foot of the Cross on Mount Giewont".', GIEWONT],
      ['Later that day he rode the cable car up Kasprowy Wierch.', TATRAS]],
    came: [['The people of Zakopane had long invited him to visit.', GIEWONT]],
    know: [
      ['He said the cross on Giewont looks toward Zakopane and Krakow, and beyond.', GIEWONT],
      ['The museum at his family home says that, of the mountains, the Tatras were closest to his heart.', 'Family Home Museum|https://domjp2.pl/en/new/the-winter-passions-of-karol-wojtyla']] },
  balice: { name: 'Balice Airport', period: 'End of the first visit home, June 10, 1979',
    did: [
      ['He said goodbye to Krakow and to Poland here at the end of his first visit as pope.', FAREWELL],
      ['He kissed the ground, "from which my heart can never be detached."', FAREWELL]],
    know: [['The airport has carried his name since 1995.', 'Airport history|https://en.wikipedia.org/wiki/Krak%C3%B3w_John_Paul_II_International_Airport']] }
};
window.NOTES_NONE = {};
})();
