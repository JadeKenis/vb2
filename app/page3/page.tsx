"use client";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-2 bg-gray-100 min-h-screen p-6">
      <img src="/image2.png" alt="AI generated content example" className="w-full rounded-lg"/>
<div className="mt-2">
  <p className="text-sm text-gray-500 italic">
    Dario Amodei neemt heel nadrukkelijk een ethisch standpunt in over AI.  © getty
  </p>
  <p className="text-xs font-bold text-gray-700 tracking-wide mt-2">
    DE TECHNOCRAAT
  </p>
</div>
      <h1 className="text-3xl font-bold">Was het verzet van Dario Amodei tegen minister Hegseth het “Ik ben Spartacus!” moment van Silicon Valley?</h1>
      <p className="text-gray-700 italic">
        Het verzet van Dario Amodei tegen minister van “Oorlog” Pete Hegseth, en de rechtszaak waar dat nu op uitdraait, lijkt steeds meer op een keerpunt. Al keert Silicon Valley nooit meer terug naar vroeger.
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
      <p className="text-sm text-gray-500">13 maart 2026 om 23:59</p>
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
        Big tech schaarde zich deze week haast eenstemmig achter Dario Amodei, de bevlogen en tegendraadse oprichter van Anthropic die de confrontatie met Maga (Make America Great Again) aandurft. Wie had dat zien aankomen? Ze doen dat weliswaar niet via grote publieke verklaringen. En ze hoeden er zich voor om Trump frontaal aan te vallen. De kritiek zit, in advocatentaal omzwachteld, in een aantal zogenoemde amicus briefs, documenten waarin deze bedrijven hun steun uitspreken voor Anthropic in zijn juridische strijd tegen het Pentagon.
      </p>
      <p className="text-gray-700">
        Toch staat er rake taal in. De strafmaatregel die minister van “Oorlog” Pete Hegseth Anthropic oplegt, namelijk het uitroepen tot “risico voor de toeleveringsketen”, creëert “een cultuur van dwang, medeplichtigheid en stilte waarbij het publiek begrijpt dat de regering alle middelen waarover het beschikt zal gebruiken om te straffen wie het aandurft het oneens te zijn”. En dat staat in een document dat – indirect – ondertekend is door Amazon, Google en Apple (via de belangengroep Chamber of Progress).
      </p>
      <img src="/SiliconValley.jpg" alt="AI generated content example" className="w-1/2 rounded-lg"></img>
      <p className="text-gray-700">
        Is dit nu het “Ik ben Spartacus!’” moment van Silicon Valley? Nee, daarvoor is het allemaal veel te voorzichtig. Chamber of Progress argumenteert vooral dat Anthropics recht op vrije meningsuiting wordt geschonden. Het is Anthropics goed recht om ethische bezwaren te formuleren, zeggen ze. Microsoft gaat, opmerkelijk, net iets verder: het spreekt zelfs voorzichtige steun uit voor die ethische bezwaren, met heel wat mitsen en maren.
      </p>
      <p className="text-gray-700">
        Opkomen voor het recht op vrije meningsuiting, daarmee steek je in de VS je nek niet te ver uit. Trump en zijn Maga-beweging hebben van dat begrip natuurlijk wel een heel eigen invulling: jaren hebben ze luid geklaagd dat big tech hun eigen meningsuiting beknot, nu verdragen ze amper tegenspraak. Maar in wat bredere conservatieve kringen is er best nog wel steun voor het idee dat iedereen zijn zegje mag hebben.
      </p>
      <p className="text-gray-700">
        Heeft big tech deze week echt een bocht genomen? Waarschijnlijk wel. Of dat is vanwege het inspirerende voorbeeld van Amodei, of omdat ze voelen dat de politieke wind stilaan van richting verandert: moeilijk te zeggen. Maar hoe dan ook: het wordt niet meer zoals vroeger. We zullen van deze ceo’s de komende jaren waarschijnlijk weinig politieke gevoelige uitspraken horen.
      </p>
      <img src="/bigtech.jpg" alt="AI generated content example" className="w-1/2 rounded-lg"></img>
      <p className="text-gray-700">
        Wanneer deze ceo’s zich in het verleden van hun progressiefste kant lieten zien, was dat (zoveel is ondertussen duidelijk) zelden vanuit een diepe overtuiging. Het was eerder omdat veel van hun waardevolste werknemers dat op prijs stellen. Zo kregen de werknemers van Google het bedrijf ooit zo ver dat het een uiterst lucratief contract met Defensie liet vallen.
      </p>
      <p className="text-gray-700">
        Tegenwoordig hebben de werknemers van Silicon Valley veel minder in de pap te brokken, en dat merk je. Met één uitzondering, weliswaar: de paar honderd AI-experts die de meest geavanceerde LLM’s kunnen bouwen. Die zijn zo in trek, en zo rijk, dat ze wél nog de luxe hebben om volgens hun overtuiging te handelen.
      </p>
      <p className="text-gray-700">
        Daarom is het waarschijnlijk geen toeval dat de technologiebedrijven net nu en in deze zaak beslissen hun rug te rechten: Amodei neemt heel nadrukkelijk en moedig een ethisch standpunt in over AI. Dat is bij die topontwikkelaars erg goed ontvangen.
      </p>
      <div className="grid grid-cols-2 gap-4 mt-4">
  {/* Card 1 */}
  <a href="/page2" className="block">
    <div className="flex items-center justify-between bg-gray-200 p-3 rounded-lg hover:bg-gray-300 transition cursor-pointer h-full">
      <div className="max-w-[70%]">
        <p className="text-[10px] font-semibold text-gray-600">
          LEES VORIG ARTIKEL
        </p>
        <p className="text-sm text-gray-800 leading-tight">
          Leidt AI-slop tot de dood van sociale media?
        </p>
      </div>

      <img
        src="/ai-pic.png"
        alt="Artikel 1"
        className="w-18 h-26 object-cover rounded"
      />
    </div>
  </a>

  {/* Card 2 */}
  <a href="/page2" className="block">
    <div className="flex items-center justify-between bg-gray-200 p-3 rounded-lg hover:bg-gray-300 transition cursor-pointer h-full">
      <div className="max-w-[70%]">
        <p className="text-[10px] font-semibold text-gray-600">
          LEES VORIG ARTIKEL
        </p>
        <p className="text-sm text-gray-800 leading-tight">
          Vibecoding: zo maak je in enkele minuten je eigen games, websites en apps met AI
        </p>
      </div>

      <img
        src="/image1.png"
        alt="Artikel 2"
        className="w-18 h-26 object-cover rounded"
      />
    </div>
  </a>
</div>
      <a
  href="https://www.standaard.be/media-en-cultuur/chatgpt-boycotten-of-meteen-de-hele-big-tech/139339709.html"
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
        ChatGPT boycotten, of meteen de hele big tech?
      </p>
    </div>

    <img
      src="/chatgpt.png"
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
</div>
    </div>
  );
}