<template>
  <div id="sketchList" class="animated fadeIn">
    <b-row>
      <b-col lg="12">
        <c-table caption="<i class='fa fa-align-justify'></i> Sketches Table"
         :items="list" :slots="fields" :fields="fields">
          <template slot="id" slot-scope="row">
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
  import {
    cTable
  } from '~/components'

  export default {
    name: 'sketches',
    components: {
      cTable
    },
    data: function() {
      return {
        fields: [
          {
            key: 'id',
            label: this.$t('sketch.LABELS.id'),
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
      await this.$store.dispatch('sketchModule/getAll')
    },
    computed: {
      ...mapState({
        list: state => state.sketchModule.list
      })
    },
    methods: {}
  }
</script>
