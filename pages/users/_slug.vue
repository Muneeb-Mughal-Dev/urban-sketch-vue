<template>
  <div id="userDetail" class="animated fadeIn">
    <b-row>
      <b-col sm="6" lg="3">
        <b-card no-body class="bg-primary">
          <b-card-body class="pb-0">
            <h4 class="mb-0">{{userDetail.sketches && userDetail.sketches.length}}</h4>
            <p>Total sketches</p>
          </b-card-body>
        </b-card>
      </b-col>
      <b-col sm="6" lg="3">
        <b-card no-body class="bg-warning">
          <b-card-body class="pb-0">
            <h4 class="mb-0">{{userDetail.followers && userDetail.followers.length}}</h4>
            <p>Total followers</p>
          </b-card-body>
        </b-card>
      </b-col>
    </b-row>

    <b-row>
      <b-col md="5">
        <b-card>
          <div slot="header">
            <strong>User Media </strong>
          </div>
          <b-row>
            <b-col sm="12">
              <b-row>
                <b-col sm="12" class="ta-center pb-2">
                  <b-img thumbnail fluid :src="userDetail.imageUrl" class="user-avatar"/>
                </b-col>
              </b-row>
            </b-col>
          </b-row>
        </b-card>
      </b-col>
      <b-col md="7">
        <b-card>
          <div slot="header">
            <strong>User Detail </strong>
          </div>
          <b-row>
            <b-col sm="12">
              <b-row>
                <b-col sm="4">
                  <label>{{$t('user.LABELS.id')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="id" size="sm" type="text" placeholder="Id" :value="userDetail.id" disabled/>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('user.LABELS.name')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="name" size="sm" type="text" placeholder="Name" :value="userDetail.name" disabled/>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('user.LABELS.email')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="email" size="sm" type="text" placeholder="Email" :value="userDetail.email" disabled/>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('user.LABELS.createdAt')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="createdAt" size="sm" type="text" placeholder="Created At" :value="userDetail.createdAt | moment('dddd, MMMM Do YYYY')" disabled/>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('user.LABELS.bio')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="bio" size="sm" type="text" placeholder="Bio" :value="userDetail.bio" disabled/>
                </b-col>
              </b-row>
              <b-row>
                <b-col sm="4">
                  <label>{{$t('user.LABELS.instaHandle')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="instaHandle" size="sm" type="text" placeholder="InstaHandle" :value="userDetail.instaHandle" disabled/>
                </b-col>
              </b-row>
              <b-row>
                <b-col sm="4">
                  <label>{{$t('user.LABELS.website')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="website" size="sm" type="text" placeholder="Website" :value="userDetail.website" disabled/>
                </b-col>
              </b-row>
            </b-col>
          </b-row>
        </b-card>
      </b-col>
    </b-row>

    <b-row>
      <b-col lg="12">
        <c-table caption="<i class='fa fa-align-justify'></i> User Followers"
         :items="userDetail.followers" :slots="followerFields" :fields="followerFields">
          <template slot="name" slot-scope="row">
            <b-link :to="`/users/${row.data.item.id}`">{{row.data.item.name}}</b-link>
          </template>
          <template slot="imageUrl" slot-scope="row">
            <b-img thumbnail fluid :src="row.data.item.imageUrl" />
          </template>
        </c-table>
      </b-col>
    </b-row>

    <b-row>
      <b-col lg="12">
        <c-table caption="<i class='fa fa-align-justify'></i> User Sketches"
         :items="userDetail.sketches" :slots="sketchFields" :fields="sketchFields">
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
  import {
    cTable
  } from '~/components'

  export default {
    name: 'UserDetail',
    components: {
      cTable
    },
    data: function() {
      return {
        followerFields: [
          {
            key: 'name',
            label: this.$t('follower.LABELS.name'),
            sortable: false,
            customRender: true
          },
          {
            key: 'imageUrl',
            sortable: false,
            label: this.$t('follower.LABELS.imageUrl'),
            customRender: true
          }
        ],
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
        ]
      }
    },
    async mounted() {
      let userId = this.$route.params.slug;
      await this.$store.dispatch('userModule/getDetail', { userId })
    },
    computed: {
      ...mapState({
        userDetail: state => state.userModule.detail
      })
    },
    methods: {
    }
  }
</script>
