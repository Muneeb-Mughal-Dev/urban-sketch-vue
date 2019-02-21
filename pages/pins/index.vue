<template>
  <div class="animated fadeIn">
    <b-row>
      <b-col sm="6" lg="3">
        <b-card no-body class="bg-primary">
          <b-card-body class="pb-0">
            <h4 class="mb-0">{{list.length}}</h4>
            <p>Total pins</p>
          </b-card-body>
        </b-card>
      </b-col>
    </b-row>
    <b-row>
      <b-col lg="12">
        <c-table caption="<i class='fa fa-align-justify'></i> Pins Table"
         :items="list" :slots="fields" :fields="fields">
          <template slot="action" slot-scope="row">
            <b-link :to="`/pins/${row.data.item.id}`">View detail</b-link>
          </template>
          <template slot="createdAt" slot-scope="row">
            {{row.data.item.createdAt | moment("from", "now")}}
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
    name: 'Pins',
    components: {
      cTable
    },
    data: function() {
      return {
        fields: [
          {
            key: 'action',
            label: this.$t('global.TABLE.action'),
            sortable: false,
            customRender: true
          },
          {
            key: 'name',
            label: this.$t('pin.LABELS.name'),
            sortable: false
          },
          {
            key: 'createdAt',
            sortable: false,
            label: this.$t('pin.LABELS.createdAt'),
            customRender: true
          },
          {
            key: 'countSketches',
            sortable: false,
            label: this.$t('pin.LABELS.countSketches'),
          },
          {
            key: 'address',
            sortable: false,
            label: this.$t('pin.LABELS.address'),
          }
        ],
      }
    },
    async mounted() {
      await this.$store.dispatch('pinModule/getAll')
    },
    computed: {
      ...mapState({
        list: state => state.pinModule.list
      })
    },
    methods: {}
  }
</script>
