<script setup>
import { Map, TileLayer, Marker, Point } from "leaflet"
import { onMounted, useTemplateRef } from "vue";

import "leaflet/dist/leaflet.css";

// This script initializes a Leaflet map centered to POuL headquarters
// Docs: https://leafletjs.com/examples/quick-start/

const poul_position = [45.4771659, 9.2297918];

// const mapID = useTemplateRef('map')

onMounted(() => {
  const map = new Map("map", {keyboard: false}).setView(poul_position, 17);

  new TileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors',
  }).addTo(map);

  const marker = new Marker(poul_position).addTo(map);
  const offset=new Point(0, 700);

  marker.bindPopup('<b>We are here!</b><br>POuL headquarters<br> Politecnico di Milano (Leonardo),<br>Building 9A, ground floor<br><a href="https://go.polimi.it/maps/MIA0113">PoliMaps</a> &bullet; <a href="https://www.openstreetmap.org/node/6284640534">OpenStreetMap</a>', offset);

  // // The map container changes size once displayed. We force map redraw when we reach the map slide. (This is a workaround)
  // Reveal.on( 'slidechanged', event => {
  //   if (Reveal.getCurrentSlide().className.includes("poul-map")) {
  //   map.invalidateSize();
  //   }
  // } );
})
</script>

<template>
      <div ref="map" id="map" class="p-5 h-300px"/>
</template>
