"use client";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-2 bg-gray-100 min-h-screen p-6">
      <img src="/ai-pic.png" alt="AI generated content example" className="w-full rounded-lg"/>
<div className="mt-2">
  <p className="text-sm text-gray-500 italic">
    Schattige katten, gegenereerd door AI. © youtube
  </p>
  <p className="text-xs font-bold text-gray-700 tracking-wide mt-2">
    DE TECHNOCRAAT
  </p>
</div>
      <h1 className="text-3xl font-bold">Leidt AI-slop tot de dood van sociale media?</h1>
      <p className="text-gray-700 italic">
        Sociale media slibben de jongste paar maanden angstwekkend snel dicht met AI-slop: video's met mensen die niet bestaan en gebeurtenissen die zich niet hebben voorgedaan. Blijven we daar in 2026 naar kijken?
      </p>
      <div className="flex items-center justify-between border-t pt-4">
  <div className="flex items-center space-x-3">
    <img
      src="/author.jpg"
      alt="Dominique Deckmyn"
      className="w-10 h-10 rounded-full"
    />
    <div>
      <p className="font-semibold">Dominique Deckmyn</p>
      <p className="text-sm text-gray-500">2 januari 2026 om 23:59</p>
    </div>
  </div>

  <div className="flex space-x-2">
    {/* Play / Listen */}
    <button
      onClick={() => alert("Audio afspelen...")}
      className="border px-3 py-1 rounded flex items-center space-x-2 hover:bg-gray-200 transition"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M6 4l10 6-10 6V4z" />
      </svg>
      <span>Luisteren</span>
    </button>

    {/* Share */}
    <button
      onClick={() => {
        navigator.clipboard.writeText(window.location.href);
        alert("Link gekopieerd!");
      }}
      className="border px-3 py-1 rounded flex items-center space-x-2 hover:bg-gray-200 transition"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 12v.01M12 4v.01M20 12v.01M12 20v.01M8 12a4 4 0 018 0 4 4 0 01-8 0z"
        />
      </svg>
      <span>Delen</span>
    </button>
  </div>
</div>
      <p className="text-gray-700">
        De grootste technologische doorbraak van 2025, of toch die met de zichtbaarste gevolgen, zijn de videogenerators als Sora en Veo, waardoor iedereen nu in enkele seconden een realistisch uitziende video kan maken over elk onderwerp. De grote vraag voor 2026 is: willen we daarnaar blijven kijken?
      </p>
      <p className="text-gray-700">
        Dat we zoveel AI-slop te zien krijgen de jongste weken, heeft niet alleen te maken met de enorm toegenomen productie, maar ook met wat algoritmes ons aanbevelen. Met keuzes die bedrijven als Meta, Google en Bytedance (Tiktok) voor ons maken, dus. Als je op Youtube een nieuwe account aanmaakt, dan is 20 procent van de video’s die je worden aangeboden van AI afkomstig.
      </p>
      <img src="/ai-slop.jpeg" alt="AI generated content example" className="w-1/3 rounded-lg"></img>
      <p className="text-gray-700">
        Mark Zuckerberg heeft het in oktober letterlijk gezegd: AI-gegenereerde inhoud betekent een nieuw tijdperk in sociale media. Tijdens het eerste tijdperk deelden we ons eigen leven op Facebook en Instagram, zei hij. Maar al snel bleek dat we ons liever vergapen aan de levens van celebrity’s en influencers – tijdperk twee. En nu komt er een stortvloed van AI-video’s aan.
      </p>
      <p className="text-gray-700">
        Zuckerberg stelt het voor alsof die AI-inhoud er gewoon bovenop komt. Maar laten we wel wezen: hoe meer AI in onze feed, hoe minder video’s we bekijken van professionele makers en van onze eigen vrienden. Nochtans hadden sociale media echt wel een bestaansreden, namelijk dat we geïnteresseerd zijn in wat er gebeurt met echte mensen. Zijn we in 2026 dan zo veranderd?
      </p>
      <p className="text-gray-700">
        Volgens Zuckerberg wel. Hij denkt dat dit is wat we écht willen: boven op de algoritmes die ons altijd precies tonen wat we graag zien, komen nu de videogenerators die daar zonder enige beperking eindeloos meer van kunnen genereren. Nog meer kattenvideo’s, onmogelijke stunts, spectaculaire taarten of gewelddadige pranks, of wat ook je ding mag zijn (elders op het internet krijgen pornoliefhebbers nu video’s te zien die almaar meer tonen van wat ze willen, ook als dat anatomisch totaal onmogelijk is).
      </p>
      <img src="/ai-slopp.jpeg" alt="AI generated content example" className="w-1/2 rounded-lg"></img>
      <p className="text-gray-700">
        Die beelden zijn niet echt. Die mensen bestaan niet, die dingen zijn nooit gebeurd. Maar Zuckerberg gaat ervan uit dat dat er niet toe doet: u wilt kattenvideo’s, u krijgt kattenvideo’s die nog veel schattiger zijn dan in het echt.
      </p>
      <p className="text-gray-700">
        Misschien. Maar zelf ben ik de afgelopen twee maanden uiterst gevoelig geworden voor AI-slop: vanaf het moment dat ik de indruk krijg dat een video AI-gegenereerd is, klik ik ’m weg. Net zoals ik stop met een tekst te lezen zodra ik vermoed dat ChatGPT de voornaamste auteur was.
      </p>
      <p className="text-gray-700">
        De eerste paar weken was AI-video nieuw en verrassend, dat wel. En nu nog is het soms lachen geblazen met sommige van die Sora-filmpjes (ook al mijd ik ze). Er is heus wel een plaats voor AI-video, bijvoorbeeld om speciale effecten te produceren in films. En er zijn creatieve mensen die toffe, vaak heel grappige video’s maken die zonder AI onbetaalbaar duur zouden zijn.
      </p>
      <img src="/ai-sloppp.jpeg" alt="AI generated content example" className="w-1/2 rounded-lg"></img>
      <p className="text-gray-700">
        Maar horen ze thuis op Instagram en Facebook? Dat waren toch ‘sociale’ media, nietwaar? Wat precies is de sociale dimensie van kijken naar een eindeloze stroom van door een computer gegenereerde video’s, aanbevolen door een algoritme? In die zin zien we nu de dood van sociale media. Al lijkt Zuckerberg daar niet echt van wakker te liggen.
      </p>
      <p className="text-gray-700">
        Technocraat Dominique Deckmyn is elke vrijdag te horen in de podcast ‘Bits & atomen’.
      </p>
      <div className="grid grid-cols-2 gap-4 mt-4">
  {/* Card 1 */}
  <a href="/page2" className="block">
    <div className="flex items-center justify-between bg-gray-200 p-3 rounded-lg hover:bg-gray-300 transition cursor-pointer h-full">
      <div className="max-w-[70%]">
        <p className="text-[10px] font-semibold text-gray-600">
          LEES VOLGEND ARTIKEL
        </p>
        <p className="text-sm text-gray-800 leading-tight">
          Vibecoding: zo maak je in enkele minuten je eigen games, websites en apps met AI
        </p>
      </div>

      <img
        src="/image1.png"
        alt="Artikel 1"
        className="w-18 h-26 object-cover rounded"
      />
    </div>
  </a>

  {/* Card 2 */}
  <a href="/page3" className="block">
    <div className="flex items-center justify-between bg-gray-200 p-3 rounded-lg hover:bg-gray-300 transition cursor-pointer h-full">
      <div className="max-w-[70%]">
        <p className="text-[10px] font-semibold text-gray-600">
          LEES VOLGEND ARTIKEL
        </p>
        <p className="text-sm text-gray-800 leading-tight">
          Was het verzet van Dario Amodei tegen minister Hegseth het “Ik ben Spartacus!” moment van Silicon Valley?
        </p>
      </div>

      <img
        src="/image2.png"
        alt="Artikel 2"
        className="w-18 h-26 object-cover rounded"
      />
    </div>
  </a>
</div>
      <a
  href="https://www.standaard.be/economie/kandidaat-product-van-het-jaar-de-ai-videogenerator.-de-acteursfilm-zal-duurder-worden-dan-de-superheldenproductie/117713430.html"
  target="_blank"
  rel="noopener noreferrer"
  className="block"
>
  <div className="flex items-center justify-between bg-gray-200 p-4 rounded-lg hover:bg-gray-300 transition cursor-pointer">
    <div className="max-w-[80%]">
      <p className="text-xs font-semibold text-gray-600">
        LEES OOK
      </p>
      <p className="text-gray-800">
        Kandidaat-product van het jaar: de AI-videogenerator. “De acteursfilm zal duurder worden dan de superheldenproductie”
      </p>
    </div>

    <img
      src="/robot-arm.png"
      alt="AI videogenerator illustratie"
      className="w-24 h-24 object-cover rounded"
    />
  </div>
</a>
<div className="flex space-x-2">
  {/* Cultuur en media */}
  <a
    href="https://www.standaard.be/media-en-cultuur/"
    target="_blank"
    rel="noopener noreferrer"
    className="border px-3 py-1 rounded flex items-center space-x-2 hover:bg-gray-200 transition"
  >
    <span>Cultuur en media</span>
  </a>

  {/* De Technocraat */}
  <a
    href="https://www.standaard.be/tag/de-technocraat/"
    target="_blank"
    rel="noopener noreferrer"
    className="border px-3 py-1 rounded flex items-center space-x-2 hover:bg-gray-200 transition"
  >
    <span>De Technocraat</span>
  </a>

  {/* Artificiële intelligentie */}
  <a
    href="https://www.standaard.be/tag/artificiele-intelligentie/"
    target="_blank"
    rel="noopener noreferrer"
    className="border px-3 py-1 rounded flex items-center space-x-2 hover:bg-gray-200 transition"
  >
    <span>Artificiële intelligentie</span>
  </a>

  {/* Mark Zuckerberg */}
  <a
    href="https://www.standaard.be/tag/mark-zuckerberg/"
    target="_blank"
    rel="noopener noreferrer"
    className="border px-3 py-1 rounded flex items-center space-x-2 hover:bg-gray-200 transition"
  >
    <span>Mark Zuckerberg</span>
  </a>
</div>
    </div>
  );
}