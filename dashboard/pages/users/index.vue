<template>
  <div id="userList" class="animated fadeIn">
    <b-row>
      <b-col sm="6" lg="3">
        <b-card no-body class="bg-primary">
          <b-card-body class="pb-0">
            <h4 class="mb-0">{{list.length}}</h4>
            <p>Total users</p>
          </b-card-body>
        </b-card>
      </b-col>
    </b-row>
    <b-row>
      <b-col lg="12">
        <c-table caption="<i class='fa fa-align-justify'></i> Users Table"
         :items="list" :slots="fields" :fields="fields">
          <template slot="action" slot-scope="row">
            <b-link :to="`/users/${row.data.item.id}`">View detail</b-link>
          </template>
          <template slot="createdAt" slot-scope="row">
            {{row.data.item.createdAt | moment("from", "now")}}
          </template>
          <template slot="imageUrl" slot-scope="row">
            <b-img thumbnail fluid :src="row.data.item.imageUrl" />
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
    name: 'users',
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
            key: 'imageUrl',
            sortable: false,
            label: this.$t('user.LABELS.imageUrl'),
            customRender: true
          },
          {
            key: 'name',
            label: this.$t('user.LABELS.name'),
            sortable: true
          },
          {
            key: 'email',
            label: this.$t('user.LABELS.email'),
            sortable: true
          },
          {
            key: 'createdAt',
            sortable: true,
            label: this.$t('user.LABELS.createdAt'),
            customRender: true
          }
        ],
      }
    },
    async mounted() {
      await this.$store.dispatch('userModule/getAll')
    },
    computed: {
      ...mapState({
        list: state => state.userModule.list
      })
    },
    methods: {}
  }
</script>
