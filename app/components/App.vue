<template>
    <Page>
        <ActionBar title="Urban Sketch"/>
        <GridLayout>
            <Home> </Home>
        </GridLayout>
    </Page>
</template>

<script>
    import * as utils from "utils/utils";
    import Home from "./Home";
    export default {
        components: {
            Home
        },
        data () {
            return { };
        },
        methods: { }
    };
</script>

<style scoped>
    ActionBar {
        background-color: #53ba82;
        color: #ffffff;
    }

    .message {
        vertical-align: center;
        text-align: center;
        font-size: 20;
        color: #333333;
    }
</style>
