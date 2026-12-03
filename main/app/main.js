

import { Map, View } from 'ol';
import { register } from 'ol/proj/proj4';

import { defaults as defaultInteractions } from 'ol/interaction';
import proj4 from 'proj4';
import { appState } from './states/app';

import TileLayer from 'ol/layer/Tile';
import OSM from 'ol/source/OSM';
import TileWMS from 'ol/source/TileWMS';

import WMTS, { optionsFromCapabilities } from 'ol/source/WMTS';
import WMTSCapabilities from 'ol/format/WMTSCapabilities';

import MousePosition from 'ol/control/MousePosition.js';
import {defaults as defaultControls} from 'ol/control/defaults.js';
import {createStringXY} from 'ol/coordinate.js'


export const defaultExtent = {
  center: [-4.32820, 38.32563],
  zoom: 17,
  extent: [-27.50994118874816, 26.442727940677784, 10.45880881125184, 44.23865847768454]
};

// Cambios
proj4.defs('EPSG:25831','+proj=utm +zone=31 +ellps=GRS80 +units=m +no_defs +type=crs');
proj4.defs('EPSG:25830','+proj=utm +zone=30 +ellps=GRS80 +units=m +no_defs +type=crs');
proj4.defs("EPSG:25829","+proj=utm +zone=29 +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs +type=crs");
proj4.defs('EPSG:25828','+proj=utm +zone=28 +ellps=GRS80 +units=m +no_defs +type=crs');
proj4.defs('EPSG:4258','+proj=longlat +ellps=GRS80 +no_defs +type=crs');
proj4.defs('EPSG:4083','+proj=utm +zone=28 +ellps=GRS80 +units=m +no_defs +type=crs');
register(proj4);

const mousePositionControl = new MousePosition({
  coordinateFormat: createStringXY(4),
  projection: 'EPSG:4326',
  // comment the following two lines to have the mouse position
  // be placed within the map.
  className: 'custom-mouse-position',
  target: document.getElementById('mouse-position'),
});

const source_ign = new TileLayer({
  source: new OSM({
    url: "https://{a-c}.tile.openstreetmap.org/{z}/{x}/{y}.png"
  })
});


const source_pnoa = new TileLayer({
  source: new TileWMS({
    url: 'https://www.ign.es/wms-inspire/pnoa-ma',
    params: {
      LAYERS: 'OI.OrthoimageCoverage',
      FORMAT: 'image/png',
      TRANSPARENT: false
    },
    crossOrigin: 'anonymous'
  })
});


appState.map = new Map({
  target: 'map',
 // layers: [source_ign],
  controls: [],
  interactions: defaultInteractions(),   // ← aquí sí es correcto
  view: new View({
    center: proj4('EPSG:4326', 'EPSG:3857', defaultExtent.center),
    zoom: defaultExtent.zoom,
    constrainResolution: true,
    projection: 'EPSG:3857'
  })
});


//appState.map.addLayer(source_ign);

async function crearCapasHibridas(map) {
  const parser = new WMTSCapabilities();

  async function crearCapa(url, nombre, formato) {
    const response = await fetch(
      `${url}?SERVICE=WMTS&REQUEST=GetCapabilities&VERSION=1.0.0`
    );

    if (!response.ok) {
      throw new Error(`Error al consultar WMTS: ${url}`);
    }

    const capabilities = parser.read(await response.text());

    const options = optionsFromCapabilities(capabilities, {
      layer: nombre,
      matrixSet: 'GoogleMapsCompatible'
    });

    if (!options) {
      throw new Error(`No se encontró la capa ${nombre}`);
    }

    options.format = formato;

    return new TileLayer({
      source: new WMTS(options)
    });
  }

  const pnoa = await crearCapa(
    'https://www.ign.es/wmts/pnoa-ma',
    'OI.OrthoimageCoverage',
    'image/jpeg'
  );

  const callejero = await crearCapa(
    'https://www.ign.es/wmts/ign-base',
    'IGNBaseTodo',
    'image/jpeg'
  );

  // Primero la ortofoto y después el callejero encima.
  appState.map.addLayer(pnoa);
  //appState.map.addLayer(callejero);
}

const pnoaProvisional = new TileLayer({
  source: new TileWMS({
    url: 'https://wms-pnoa.idee.es/pnoa-provisionales',
    params: {
      LAYERS: 'OF',
      VERSION: '1.3.0',
      FORMAT: 'image/png',
      TRANSPARENT: true
    },
    crossOrigin: 'anonymous'
  })
});

appState.map.addLayer(pnoaProvisional);

crearCapasHibridas(appState.map).catch(console.error);

document.addEventListener("visor:drawer-changed", () => {
  appState.map.updateSize();
});



const projectionSelect = document.getElementById('projection');
projectionSelect.addEventListener('change', function (event) {
  mousePositionControl.setProjection(event.target.value);
});

const precisionInput = document.getElementById('precision');
precisionInput.addEventListener('change', function (event) {
  const format = createStringXY(event.target.valueAsNumber);
  mousePositionControl.setCoordinateFormat(format);
});
