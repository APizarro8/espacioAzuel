import VectorLayer from 'ol/layer/Vector.js';
import VectorSource from 'ol/source/Vector.js';
import Point from 'ol/geom/Point.js';
import Style from 'ol/style/Style.js';
import Icon from 'ol/style/Icon.js';
import Feature from 'ol/Feature.js';
import { fromLonLat } from 'ol/proj';

import { appState } from '../states/app';


const layer = new VectorLayer({
source: new VectorSource({
    features: [
    new Feature({
        geometry: new Point(fromLonLat([-4.32820, 38.32563])),
    })
    ]
}),
style: new Style({
    image: new Icon({
    anchor: [0.5, 1],
    crossOrigin: 'anonymous',
    src: 'marker-icon.png',
    })
})
});
appState.map.addLayer(layer);