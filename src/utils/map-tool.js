import mapboxgl from 'mapbox-gl'
import MapboxGeocoder from 'mapbox-gl-geocoder';
import 'mapbox-gl-geocoder/dist/mapbox-gl-geocoder.css';

const urlSearch = 'https://api.mapbox.com/geocoding/v5/mapbox.places/';
const TIME_DELAY = 2000;

/**
 * Call a function when the map's style has loaded. You can safely add and
 * modify map layers within this function
 *
 * @param {mapboxgl.Map} map
 * @param {function} fn
 */
function onMapStyleLoaded (map, fn) {
  if (map.isStyleLoaded()) return process.nextTick(fn)
  map.once('styledata', () => onMapStyleLoaded(map, fn))
}

/**
 * Call a function when the map's tiles have loaded, i.e. most network activity
 * is complete (although sprite and font loading may still be occurring)
 *
 * @param {mapboxgl.Map} map
 * @param {function} fn
 */
function onMapTilesLoaded (map, fn) {
  if (map.areTilesLoaded()) return process.nextTick(fn)
  map.once('sourcedata', () => onMapTilesLoaded(map, fn))
}

/**
 * Call a function when the map has finished rendering and transitions are
 * complete
 *
 * @param {mapboxgl.Map} map
 * @param {function} fn
 */
function onMapRenderComplete (map, fn) {
  if (map.loaded()) return process.nextTick(fn)
  map.once('render', () => onMapRenderComplete(map, fn))
}

const MapTool = {
  /**
   *
   * @param {string} accessToken
   * @param {json map option} config
   * @param {geojson} dataSource
   * @param {object: { class, event}} markerConfig
   * return element map
   */
  init(accessToken, config, dataSource, markerConfig, isAddSearch = false) {
    mapboxgl.accessToken = accessToken;
    var map = new mapboxgl.Map(config);

    if (isAddSearch) {
      map.addControl(new MapboxGeocoder({
        accessToken: mapboxgl.accessToken
      }));
    }

    map.on('load', function () {
      map.addSource("pinsurban", {
        type: "geojson",
        data: dataSource,
        cluster: true,
        clusterMaxZoom: 14, // Max zoom to cluster points on
        clusterRadius: 50 // Radius of each cluster when clustering points (defaults to 50)
      });

      // map.addLayer({
      //   id: "clusters",
      //   type: "circle",
      //   source: "pinsurban",
      //   filter: ["==", "cluster", true],
      //   paint: {
      //     // Use step expressions (https://docs.mapbox.com/mapbox-gl-js/style-spec/#expressions-step)
      //     // with three steps to implement three types of circles:
      //     //   * Blue, 20px circles when point count is less than 10
      //     //   * Yellow, 30px circles when point count is between 10 and 50
      //     //   * Pink, 40px circles when point count is greater than or equal to 50
      //     "circle-color": [
      //       "step",
      //       ["get", "point_count"],
      //       "#51bbd6",
      //       10,
      //       "#f1f075",
      //       50,
      //       "#f28cb1"
      //     ],
      //     "circle-radius": [
      //       "step",
      //       ["get", "point_count"],
      //       20,
      //       10,
      //       30,
      //       50,
      //       40
      //     ]
      //   }
      // });

      map.addLayer({
        id: "clusters",
        type: "symbol",
        source: "pinsurban",
        filter: ["==", "cluster", true],
        layout: {
          "icon-image": "urban-sketch-clusters-2",
          "icon-size": 0.1,
          "icon-allow-overlap": true
        }
      });

      map.addLayer({
        id: "cluster-count",
        type: "symbol",
        source: "pinsurban",
        filter: ["==", "cluster", true],
        layout: {
          "text-field": "{point_count_abbreviated}",
          "text-font": ["DIN Offc Pro Medium", "Arial Unicode MS Bold"],
          "text-size": 12
        },
        paint: {
          "text-color": "#FFFFFF",
        }
      });

      // inspect a cluster on click
      map.on('click', 'clusters', function (e) {
        var features = map.queryRenderedFeatures(e.point, {
          layers: ['clusters']
        });
        var clusterId = features[0].properties.cluster_id;
        map.getSource('pinsurban').getClusterExpansionZoom(clusterId, function (err, zoom) {
          if (err)
            return;

          map.easeTo({
            center: features[0].geometry.coordinates,
            zoom: zoom
          });
        });

        setTimeout(function(){ updateMarkers(); }, TIME_DELAY);
      });

      map.on('mouseenter', 'clusters', function () {
        map.getCanvas().style.cursor = 'pointer';
      });
      map.on('mouseleave', 'clusters', function () {
        map.getCanvas().style.cursor = '';
      });

      // objects for caching and keeping track of HTML marker objects (for performance)
      var markers = {};
      var markersOnScreen = {};

      function updateMarkers() {
        var newMarkers = {};
        var features = map.querySourceFeatures('pinsurban');

        // for every cluster on the screen, create an HTML marker for it (if we didn't yet),
        // and add it to the map if it's not there already
        for (var i = 0; i < features.length; i++) {
          var coords = features[i].geometry.coordinates;
          var props = features[i].properties;
          if (props.cluster) continue;
          var id = props.id;

          var marker = markers[id];
          if (!marker) {
            var el = document.createElement('div');
            el.id = `pin-${id}`
            el.className = markerConfig.class;

            el.addEventListener('click', function() {
              var elId = this.id.replace('pin-', '');
              var elMarker = this;
              markerConfig.event(elMarker, elId);
            });

            marker = markers[id] = new mapboxgl.Marker({
              element: el
            }).setLngLat(coords);
          }
          newMarkers[id] = marker;

          if (!markersOnScreen[id])
            marker.addTo(map);
        }
        // for every marker we've added previously, remove those that are no longer visible
        for (id in markersOnScreen) {
          if (!newMarkers[id])
            markersOnScreen[id].remove();
        }
        markersOnScreen = newMarkers;
      }

      map.on('data', function (e) {
        if (e.sourceId !== 'pinsurban' || !e.isSourceLoaded) return;

        map.on('move', updateMarkers);
        map.on('moveend', updateMarkers);
        updateMarkers();
      });
    });

    return map;
  },

  reloadMapResource(map, dataSource) {
    onMapRenderComplete(map, () => map.getSource('pinsurban').setData(dataSource))
  },

  /**
   *
   * @param {*} accessToken
   * @param {*} searchString
   * return list object: {
            "id": "locality.8590904765747387",
            "type": "Feature",
            "place_type": [
                "locality"
            ],
            "relevance": 1,
            "properties": {
                "wikidata": "Q1022913"
            },
            "text": "Haizhu Qu",
            "place_name": "Haizhu Qu, Guangzhou Shi, Guangdong, China",
            "matching_text": "Haizhu",
            "matching_place_name": "Haizhu, Guangzhou Shi, Guangdong, China",
            "bbox": [
                113.236784,
                23.045154,
                113.414922,
                23.1167
            ],
            "center": [
                113.26606,
                23.09876
            ],
            "geometry": {
                "type": "Point",
                "coordinates": [
                    113.26606,
                    23.09876
                ]
            },
            "context": [
                {
                    "id": "place.10664098433323280",
                    "wikidata": "Q16572",
                    "text": "Guangzhou Shi"
                },
                {
                    "id": "region.13986790090334100",
                    "short_code": "CN-44",
                    "wikidata": "Q15175",
                    "text": "Guangdong"
                },
                {
                    "id": "country.17713928879157440",
                    "short_code": "cn",
                    "wikidata": "Q148",
                    "text": "China"
                }
            ]
        }
   */
  search(accessToken, searchString) {
    return new Promise((resolve, reject) => {
      var url = `${urlSearch}${searchString}.json?access_token=${accessToken}`
      fetch(url)
        .then(function (response) {
          if (!response.ok) {
            throw Error(response.statusText);
          }
          // Read the response as json.
          return response.json();
        })
        .then(function (responseAsJson) {
          return resolve(responseAsJson.features);
        })
        .catch(function (error) {
          return reject(error);
        });
    })
  },

  /**
   *
   * @param {map object} map
   * @param {[lng, lat]} location
   */
  flyTo(map, location) {
    map.flyTo({
      center: location
    });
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
