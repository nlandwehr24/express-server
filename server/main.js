$(document).ready(function () {
  $.getJSON("data.json", function (spots) {
    let rows = "";

    spots.forEach(function (spot) {
      let latitude = spot.location[0];
      let longitude = spot.location[1];
      let mapLink = `https://www.google.com/maps?q=${latitude},${longitude}`;

      rows += `
        <tr>
          <td>${spot.name}</td>
          <td>${spot.description}</td>
          <td><a href="${mapLink}" target="_blank">Open in Google Maps</a></td>
        </tr>
      `;
    });

    $("#top-spots-body").html(rows);
  });
});
