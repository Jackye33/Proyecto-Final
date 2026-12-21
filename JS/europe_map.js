document.addEventListener("DOMContentLoaded", () => {
  const mapSection = document.getElementById("europe-network");
  const countriesLayer = document.getElementById("europe-countries-layer");
  const linksLayer = document.getElementById("europe-links-layer");
  const pinsLayer = document.getElementById("europe-pins-layer");

  if (
    !mapSection ||
    !countriesLayer ||
    !linksLayer ||
    !pinsLayer ||
    typeof d3 === "undefined" ||
    typeof topojson === "undefined"
  ) {
    return;
  }

  let isInitialized = false;

  const initEuropeMap = async () => {
    if (isInitialized) return;
    isInitialized = true;

    const projection = d3
      .geoMercator()
      .center([12.5, 51.5])
      .scale(760)
      .translate([500, 315]);

    const pathGenerator = d3.geoPath().projection(projection);
    const svgNS = "http://www.w3.org/2000/svg";

    try {
      const response = await fetch(
        "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
      );
      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const worldData = await response.json();
      const countries = topojson.feature(
        worldData,
        worldData.objects.countries
      ).features;

      const countriesFragment = document.createDocumentFragment();

      countries.forEach((feature) => {
        const [[x0, y0], [x1, y1]] = pathGenerator.bounds(feature);
        const isVisible = x1 >= -50 && x0 <= 1050 && y1 >= -50 && y0 <= 670;
        if (!isVisible) return;

        const d = pathGenerator(feature);
        if (!d) return;

        const pathEl = document.createElementNS(svgNS, "path");
        pathEl.setAttribute("d", d);
        pathEl.setAttribute("class", "country-border");
        countriesFragment.appendChild(pathEl);
      });

      countriesLayer.appendChild(countriesFragment);
    } catch (err) {
      console.error("Errore nel caricamento della mappa europea:", err);
      return;
    }

    const cities = [
      { name: "BRUXELLES", coords: [4.3517, 50.8503], delay: 0.9 },
      { name: "MADRID", coords: [-3.7038, 40.4168], delay: 1.2 },
      { name: "BOLOGNA", coords: [11.3426, 44.4949], delay: 1.5 }
    ];

    const projectedCities = cities.map((city) => ({
      ...city,
      xy: projection(city.coords)
    }));

    const pairs = [
      [projectedCities[0], projectedCities[1]],
      [projectedCities[0], projectedCities[2]],
      [projectedCities[1], projectedCities[2]]
    ];

    const linksFragment = document.createDocumentFragment();
    pairs.forEach(([a, b]) => {
      const line = document.createElementNS(svgNS, "line");
      line.setAttribute("x1", a.xy[0]);
      line.setAttribute("y1", a.xy[1]);
      line.setAttribute("x2", b.xy[0]);
      line.setAttribute("y2", b.xy[1]);
      line.setAttribute("class", "network-link");
      linksFragment.appendChild(line);
    });
    linksLayer.appendChild(linksFragment);

    const pinsFragment = document.createDocumentFragment();
    projectedCities.forEach((city) => {
      const group = document.createElementNS(svgNS, "g");
      group.setAttribute("class", "city-node");
      group.setAttribute("transform", `translate(${city.xy[0]}, ${city.xy[1]})`);

      const dropGroup = document.createElementNS(svgNS, "g");
      dropGroup.setAttribute("class", "city-pin-drop");
      dropGroup.style.setProperty("--drop-delay", `${city.delay}s`);

      const usePin = document.createElementNS(svgNS, "use");
      usePin.setAttribute("href", "#city-pin");
      usePin.setAttribute("filter", "url(#pin-glow)");

      const dot = document.createElementNS(svgNS, "circle");
      dot.setAttribute("cx", "0");
      dot.setAttribute("cy", "13");
      dot.setAttribute("r", "2.6");
      dot.setAttribute("fill", "#D4FF00");

      dropGroup.appendChild(usePin);
      dropGroup.appendChild(dot);

      const label = document.createElementNS(svgNS, "text");
      label.setAttribute("class", "city-label");
      label.setAttribute("x", "0");
      label.setAttribute("y", "32");
      label.setAttribute("text-anchor", "middle");
      label.style.setProperty("--drop-delay", `${city.delay + 0.15}s`);
      label.textContent = city.name;

      group.appendChild(dropGroup);
      group.appendChild(label);
      pinsFragment.appendChild(group);
    });
    pinsLayer.appendChild(pinsFragment);

    requestAnimationFrame(() => {
      mapSection.classList.add("is-visible");
    });
  };

  if (typeof IntersectionObserver === "undefined") {
    initEuropeMap();
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        if (entries[0]?.isIntersecting) {
          obs.disconnect();
          initEuropeMap();
        }
      },
      { rootMargin: "0px", threshold: 0.1 }
    );

    observer.observe(mapSection);
  }
});
