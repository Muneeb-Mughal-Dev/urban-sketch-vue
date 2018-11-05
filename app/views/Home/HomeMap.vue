<template>
    <Mapbox
        :accessToken="this.mapboxAccessToken"
        mapStyle="traffic_day"
        latitude="37.7397"
        longitude="-121.4252"
        hideCompass="true"
        zoomLevel="12"
        showUserLocation="false"
        disableZoom="false"
        disableRotation="false"
        disableScroll="false"
        disableTilt="false"
        @mapReady="onMapReady($event)">
    </Mapbox>
</template>

<script>
    import * as utils from "utils/utils";
    import { mapActions, mapState } from 'vuex';

    export default {
        computed: {
            ...mapState({
                mapboxAccessToken: state => state.mapboxAccessToken
            })
        },
        data () {
            return { };
        },
        methods: {
            onMapReady(args) {
                var _this = this
                args.map.addMarkers([
                    {
                        lat: 37.7397,
                        lng: -121.4252,
                        title: "Tracy, CA",
                        subtitle: "Urban Sketch",
                        onCalloutTap: () => {
                            _this.testApplyStartupModuleMutation();
                            _this.testGlobalAction();
                            _this.testNamespacedModuleAction();
                            utils.openUrl("https://www.thepolyglotdeveloper.com");
                        }
                    }
                ]);
            }
        }
    };
</script>

<style scoped></style>