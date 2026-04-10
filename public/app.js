const map = L.map("map").setView([39.6542, 66.9597], 13);

// OpenStreetMap
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
}).addTo(map);

// Serverdan ma'lumot olish
fetch("/api/residents")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((person) => {
      let color = "blue";

      if (person.status === "kambagal") color = "red";
      if (person.status === "ishsiz") color = "orange";
      if (person.status === "migrant") color = "green";

      const marker = L.circleMarker([person.lat, person.lng], {
        radius: 8,
        color: color,
      }).addTo(map);

      marker.bindPopup(`
        <b>${person.name}</b><br>
        ${person.address}<br>
        Status: ${person.status}<br>
        Reja: ${person.plan}
      `);
    });
  });
