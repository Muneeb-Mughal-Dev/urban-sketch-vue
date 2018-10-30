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
    import * as types from '../../share/store/mutation-types';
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
            // This methods to map action and get name that define on store's actions
            ...mapActions([
                'stopLoading'
            ]),
            // This methods to map actions with specific name define in each components
            ...mapActions({
                testStopLoading: 'stopLoading',
                // Can use this methods to define namespaced module action easier
                // https://vuex.vuejs.org/guide/modules.html#accessing-global-assets-in-namespaced-modules
                // Keywords: createNamespacedHelpers (of vuex)
                startupModuleStartupAction: 'startupModule/startupAction'
            }),
            // This methods use for example to interact with mutations
            testApplyMutation() {
                const payload = {
                    type: types.BEGIN_LOADING,
                    payloadData: 'some object want to move to mutations in stores'
                }
                this.$store.commit(payload)
            },
            // This methods use for example to interact with modules' mutations
            testApplyStartupModuleMutation() {
                const payload = {
                    type: 'startupModule/' + types.STARTUP_MODULE_UPDATE_STARTUPMODULESTATE,
                    payloadData: 'some string'
                }
                this.$store.commit(payload)
            },
            // This example for calling global's actions (action not in module)
            testGlobalAction() {
                let actionData = {
                    actionData: 'something'
                };
                this.testStopLoading(actionData);
            },
            testNamespacedModuleAction() {
                let actionData = {
                    actionData: 'something'
                };
                let result = this.startupModuleStartupAction(actionData)
            },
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