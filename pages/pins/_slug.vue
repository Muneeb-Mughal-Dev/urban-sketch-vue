<template>
  <div id="pinDetail" class="animated fadeIn">
    <b-row>
      <b-col sm="6" lg="3">
        <b-card no-body class="bg-primary">
          <b-card-body class="pb-0">
            <h4 class="mb-0">{{pinDetail.sketches && pinDetail.sketches.length}}</h4>
            <p>Total sketches</p>
          </b-card-body>
        </b-card>
      </b-col>
    </b-row>

    <b-row>
      <b-col md="6">
        <b-card>
          <div slot="header">
            <strong>Pin Detail </strong>
          </div>
          <b-row>
            <b-col sm="12">
              <b-row>
                <b-col sm="4">
                  <label>{{$t('pin.LABELS.id')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="id" size="sm" type="text" placeholder="Id" :value="pinDetail.id" disabled/>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('pin.LABELS.name')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="name" size="sm" type="text" placeholder="Name" :value="pinDetail.name" disabled/>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('pin.LABELS.lng')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="longitude" size="sm" type="text" placeholder="Longitude" :value="pinDetail.longitude" disabled/>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('pin.LABELS.lat')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="latitude" size="sm" type="text" placeholder="Latitude" :value="pinDetail.latitude" disabled/>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('pin.LABELS.createdAt')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="createdAt" size="sm" type="text" placeholder="Created At" :value="pinDetail.createdAt | moment('dddd, MMMM Do YYYY')" disabled/>
                </b-col>
              </b-row>
            </b-col>
          </b-row>
        </b-card>
      </b-col>

      <b-col md="6">
        <b-card>
          <div slot="header">
            <strong>Pin Map </strong>
          </div>
          <b-row>
            <b-col sm="12">
              <div id='map'></div>
            </b-col>
          </b-row>
        </b-card>
      </b-col>
    </b-row>

    <b-row>
      <b-col lg="12">
        <c-table caption="<i class='fa fa-align-justify'></i> Pin Sketches"
         :items="pinDetail.sketches" :slots="sketchFields" :fields="sketchFields">
          <template slot="action" slot-scope="row">
            <b-link :to="`/sketches/${row.data.item.id}`">View detail</b-link>
          </template>
          <template slot="createdAt" slot-scope="row">
            {{row.data.item.createdAt | moment("from", "now")}}
          </template>
          <template slot="thumbnail" slot-scope="row">
            <b-img thumbnail fluid :src="row.data.item.url" />
          </template>
          <template slot="artistName" slot-scope="row">
            {{row.data.item.user.name}}
          </template>
        </c-table>
      </b-col>
    </b-row>
  </div>
</template>

<script>
  import {mapState} from 'vuex';
  import {MapTool} from '../../shared/utils'
  import {
    cTable
  } from '~/components'

  export default {
    name: 'PinDetail',
    components: {
      cTable
    },
    data: function() {
      return {
        classMarkerDefault: 'marker',
        classMarkerNormal: 'marker-red',
        sketchFields: [
          {
            key: 'action',
            label: this.$t('global.TABLE.action'),
            sortable: false,
            customRender: true
          },
          {
            key: 'thumbnail',
            sortable: false,
            label: this.$t('sketch.LABELS.thumbnail'),
            customRender: true
          },
          {
            key: 'name',
            label: this.$t('sketch.LABELS.name'),
            sortable: false
          },
          {
            key: 'createdAt',
            sortable: false,
            label: this.$t('sketch.LABELS.createdAt'),
            customRender: true
          },
          {
            key: 'artistName',
            sortable: false,
            label: this.$t('sketch.LABELS.artistName'),
            customRender: true
          }
        ],
      }
    },
    async mounted() {
      let pinId = this.$route.params.slug;
      await this.$store.dispatch('pinModule/getDetail', { pinId })
    },
    computed: {
      ...mapState({
        pinDetail: state => state.pinModule.detail
      })
    },
    methods: {
      renderMap(location, classMarker, interactive) {
        let config = {
          container: 'map',
          style: 'mapbox://styles/mapbox/light-v9',
          center: [location.longitude, location.latitude],
          zoom: 10,
          interactive: interactive
        };
        let mapboxAccessToken = 'pk.eyJ1IjoibmFkaXIwMDIiLCJhIjoiY2puaWY3djNqMG8wbzN3cXRtZnMwenlzOCJ9.Beichz_sLqqEBwhK2Lzf1g';
        let map = MapTool.init(mapboxAccessToken, config, interactive);

        let markerConfig = {
          name: 'currentMarker',
          class: classMarker,
          location: [location.longitude, location.latitude],
          event: () => {}
        };
        let marker = MapTool.addMarker(map, markerConfig);
      },
    },
    watch: {
      pinDetail: function(newVal, oldVal) {
        if (newVal && newVal.longitude && newVal.latitude) {
          let location = {longitude: newVal.longitude, latitude: newVal.latitude}
          this.renderMap(location, `${this.classMarkerDefault} ${this.classMarkerNormal}`, false);
        }
      }
    }
  }
</script>
