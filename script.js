const destinations = {
  lapland: {
    title: "Lapland, Finland",
    tagline: "Meet Santa and ride with reindeer in a snowy forest.",
    description:
      "Step into a true winter wonderland in Lapland, where snow blankets the pine forests and magic fills the air. Visit Santa Claus Village in Rovaniemi, glide through frozen landscapes on a reindeer or husky sleigh ride, and stay in glass igloos under the Northern Lights. Experience the serene beauty of the Arctic wilderness and authentic Finnish holiday traditions like nowhere else on Earth.",
    price: "€1,200",
    image: "images/lapland-Finland.jpg",
  },
  reykjavik: {
    title: "Reykjavik, Iceland",
    tagline: "Northern lights and geothermal spas.",
    description:
      "Discover Iceland’s capital surrounded by glaciers, volcanoes, and geysers. Chase the mesmerizing Aurora Borealis, relax in the world-famous Blue Lagoon, and explore volcanic wonders and ice caves. Reykjavik combines cozy Nordic charm with nature’s raw power, offering the perfect blend of adventure and relaxation.",
    price: "€1,100",
    image: "images/Reykjavik-Iceland.jpg",
  },
  zermatt: {
    title: "Zermatt, Switzerland",
    tagline: "Ski under the Matterhorn’s shadow.",
    description:
      "Nestled at the foot of the legendary Matterhorn, Zermatt is a dream destination for ski lovers. Enjoy pristine slopes, breathtaking Alpine views, and luxurious mountain lodges. After skiing, indulge in fine Swiss cuisine and unwind in cozy après-ski lounges while the peaks glow in the twilight.",
    price: "€1,500",
    image: "images/zermatt.jpg",
  },
  banff: {
    title: "Banff, Canada",
    tagline: "Snowy peaks and frozen lakes.",
    description:
      "Banff National Park is a winter masterpiece of turquoise frozen lakes, towering mountains, and pine-covered valleys. Skate on Lake Louise, ride the gondola for panoramic views, and soak in the Banff Hot Springs. Whether you seek adventure or serenity, Banff delivers an unforgettable snow-covered escape.",
    price: "€1,300",
    image: "images/Banff-canada.jpg",
  },
  tromso: {
    title: "Tromsø, Norway",
    tagline: "Aurora Borealis capital.",
    description:
      "Known as the ‘Gateway to the Arctic’, Tromsø is one of the best places on Earth to witness the Northern Lights. Explore dramatic fjords, join dog-sledding or snowmobile safaris, and experience vibrant Sami culture. With cozy cafés and a lively nightlife, Tromsø perfectly balances Arctic wilderness with warmth and charm.",
    price: "€1,250",
    image: "images/Tromso-Norway.jpg",
  },
  aspen: {
    title: "Aspen, USA",
    tagline: "Luxury ski resort and après-ski fun.",
    description:
      "Aspen epitomizes world-class skiing and glamorous mountain living. Explore four premier ski areas, shop designer boutiques, and dine at gourmet restaurants. As evening falls, enjoy the buzzing après-ski scene or relax by a roaring fire in a luxury lodge surrounded by snowy peaks.",
    price: "€1,700",
    image: "images/Aspen-usa.jpg",
  },
  hallstatt: {
    title: "Hallstatt, Austria",
    tagline: "Fairy-tale village with lakeside snow.",
    description:
      "Hallstatt looks like it’s straight out of a snow globe. This UNESCO World Heritage village enchants visitors with its snow-covered rooftops, frozen lake views, and alpine charm. Wander through historic streets, visit ancient salt mines, and take in the serene beauty of the surrounding mountains.",
    price: "€950",
    image: "images/Hallstatt-Austria.jpg",
  },
  prague: {
    title: "Prague, Czech Republic",
    tagline: "Christmas markets and historic charm.",
    description:
      "Experience the magic of Prague in winter, when its medieval squares glow with festive lights. Explore world-famous Christmas markets, sip mulled wine beneath the Astronomical Clock, and stroll across Charles Bridge as snow gently falls over the Vltava River. A romantic, fairy-tale city in every sense.",
    price: "€850",
    image: "images/prague-Czech-Republic.jpg",
  },
  hokkaido: {
    title: "Hokkaido, Japan",
    tagline: "Snow festivals and hot springs.",
    description:
      "Japan’s northernmost island transforms into a snowy paradise each winter. Discover the Sapporo Snow Festival’s magnificent ice sculptures, ski on world-class powder in Niseko, and unwind in traditional onsen surrounded by snow. Hokkaido offers the perfect balance of adventure, culture, and relaxation.",
    price: "€1,400",
    image: "images/Hokkaido-Japan.jpg",
  },
  queenstown: {
    title: "Queenstown, New Zealand",
    tagline: "Southern Hemisphere winter wonder.",
    description:
      "Known as the ‘Adventure Capital of the World’, Queenstown is a winter playground like no other. Ski at The Remarkables or Coronet Peak, enjoy scenic lake cruises, and try bungee jumping against snow-capped mountain backdrops. A thrilling blend of natural beauty and excitement awaits.",
    price: "€1,600",
    image: "images/Queenstown-NewZeland.jpg",
  },
  chamonix: {
    title: "Chamonix, France",
    tagline: "Skiing paradise in the Alps.",
    description:
      "At the base of Mont Blanc, Chamonix stands as one of Europe’s most iconic ski resorts. Experience world-class slopes, glacier hikes, and breathtaking Alpine scenery. Off the slopes, savor fondue, relax in charming cafés, and soak in the lively après-ski vibe of this timeless mountain village.",
    price: "€1,200",
    image: "images/chamonix-France.jpg",
  },
  rovaniemi: {
    title: "Rovaniemi, Finland",
    tagline: "Santa’s hometown and igloo hotels.",
    description:
      "Rovaniemi is the official hometown of Santa Claus and a place where the Christmas spirit lasts all year. Visit Santa’s workshop, cross the Arctic Circle, and stay in glass igloos with panoramic Northern Lights views. Enjoy reindeer safaris, husky rides, and storybook winter scenery.",
    price: "€1,100",
    image: "images/Rovaniemi-Finland.jpg",
  },
  interlaken: {
    title: "Interlaken, Switzerland",
    tagline: "Snowy lakes and adventure sports.",
    description:
      "Nestled between Lake Thun and Lake Brienz, Interlaken offers an incredible mix of snow, water, and mountain adventure. Go skiing, snowboarding, or paragliding over breathtaking Alpine vistas. Whether you crave adrenaline or tranquility, Interlaken’s charm and Swiss hospitality never disappoint.",
    price: "€1,300",
    image: "images/InterlakenSwitzerland.jpg",
  },
  whistler: {
    title: "Whistler, Canada",
    tagline: "World-class ski slopes.",
    description:
      "Whistler is North America’s largest ski resort and a haven for winter sports lovers. Enjoy endless ski runs, serene forest trails, and luxurious mountain lodges. After a day on the slopes, explore Whistler Village with its lively bars, boutiques, and festive atmosphere.",
    price: "€1,600",
    image: "images/whistler-canada.jpg",
  },
  vienna: {
    title: "Vienna, Austria",
    tagline: "Elegant winter charm and cozy cafés.",
    description:
      "Vienna transforms into a snowy fairy tale each winter, with glittering palaces, festive markets, and classical music echoing through grand halls. Skate in front of City Hall, sip hot chocolate in a historic café, and enjoy the timeless elegance of Austria’s capital.",
    price: "€900",
    image: "images/vienna-Austria.jpg",
  },
};

// References
const gridSection = document.getElementById("destinations-grid");
const detailSection = document.getElementById("destination-detail");
const detailContent = document.getElementById("detail-content");
const backButton = document.getElementById("back-btn");

backButton.addEventListener("click", (e) => {
  e.preventDefault();
  detailSection.classList.add("d-none");
  gridSection.classList.remove("d-none");
  detailContent.innerHTML = "";
  gridSection.scrollIntoView({ behavior: "smooth" });
});

// Learn More buttons
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("learn-more-btn")) {
    const key = e.target.getAttribute("data-dest");
    const dest = destinations[key];
    if (dest) {
      gridSection.classList.add("d-none");
      detailSection.classList.remove("d-none");
      detailContent.innerHTML = `
        <div class="row align-items-center">
          <div class="col-md-6">
            <img src="${dest.image}" alt="${dest.title}" class="img-fluid rounded shadow">
          </div>
          <div class="col-md-6">
            <h2>${dest.title}</h2>
            <p class="text-muted">${dest.tagline}</p>
            <p>${dest.description}</p>
            <h4 class="text-success mt-3">${dest.price}</h4>
          </div>
        </div>
      `;
      detailSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
});

