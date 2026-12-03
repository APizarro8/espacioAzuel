import { PubSub } from 'pubsub-js';


const handler = { // Manejador de eventos referentes a las capas
  set (target, property, value) { // Evento cuando se añade una capa
    // Cuando añadimos una capa, guardamos un objeto en layersOnMapOrder
    let layerJson = null;
    value.imported ? layerJson = value : layerJson = getLayerJsonConfById(property);
    addLayer({
      id: property,
      zIndex: layerJson.z_index,
      name: layerJson.titulo_capa,
      imported: layerJson.imported ? layerJson.imported : false
    });
    target[property] = value;
    return true;
  },
  deleteProperty (target, property) { // Evento cuando se elimina una capa
    if (property in target) {
      delete target[property];
    }
    // Eliminar la capa del array layersOnMapOrder
    deleteLayer(property);
    return true;
  }
};

const _layersOnMap = {};

export const appState = {
  map: null,
  layersOnMap: new Proxy(_layersOnMap, handler),
};

export const removeAllLayersFromMap = function () {
  PubSub.publish('State/RemoveLayers', { layersOnMap: appState.layersOnMap });
};
