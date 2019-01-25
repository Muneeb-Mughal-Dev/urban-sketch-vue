import mapboxgl from 'mapbox-gl'
import MapboxGeocoder from 'mapbox-gl-geocoder';
import 'mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';

const MapTool = {
  /**
   *
   * @param {string} accessToken
   * @param {json map option} config
   * return element map
   */
  init(accessToken, config, isAddSearch = false) {
    mapboxgl.accessToken = accessToken;
    var map = new mapboxgl.Map(config);

    if (isAddSearch) {
      map.addControl(new MapboxGeocoder({
        accessToken: mapboxgl.accessToken
      }));
    }

    return map;
  },

  /**
   *
   * @param {map} map
   * @param {name, path, location, event} marker
   * return marker
   */
  addMarker(map, marker) {
    var el = document.createElement('div');
    el.id = `pin-${marker.name}`
    el.className = marker.class;

    el.addEventListener('click', () => {
      marker.event(el, marker.name);
    });

    // add marker to map
    return new mapboxgl.Marker(el)
      .setLngLat(marker.location)
      .addTo(map);
  },

  addMarkerOnMove(map, marker, callback) {
    map.on('move', function () {
      var center = map.getCenter();
      marker.setLngLat([center.lng, center.lat]);

      return callback([center.lng, center.lat]);
    });
  },

  clearMarkers(makers) {
    // var makers = document.querySelectorAll('id^="pin-"');

    for (let index = 0; index < makers.length; index++) {
      const element = makers[index];

      element.remove();
    }
  },

  triggerClickMarkerByName(name) {
    var elMarker = document.getElementById(`pin-${name}`);
    if (elMarker) elMarker.click();
  },

  /**
   * this.getCurrentLocation()
      .then((location) => {
        console.log(location)
      })
      .catch(error => {
        Notification.error('Location', error.message || error);
      });
   */
  getCurrentLocation() {
    var options = {
      enableHighAccuracy: true,
      timeout: 60000,
      maximumAge: 0
    };

    return new Promise((resolve, reject) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            return resolve(position.coords);
          },
          (error) => {
            return reject(error);
          },
          options
        );
      } else {
        return reject('Geolocation is not supported by this browser.');
      }
    });
  }
}

export default MapTool;
