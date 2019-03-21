<template>
  <div id="sketchDetail" class="animated fadeIn">
    <b-row>
      <b-col sm="6" lg="3">
        <b-card no-body class="bg-primary">
          <b-card-body class="pb-0">
            <h4 class="mb-0">{{sketchDetail.likes && sketchDetail.likes.length}}</h4>
            <p>Total likes</p>
          </b-card-body>
        </b-card>
      </b-col>
      <b-col sm="6" lg="3">
        <b-card no-body class="bg-warning">
          <b-card-body class="pb-0">
            <h4 class="mb-0">{{sketchDetail.comments && sketchDetail.comments.length}}</h4>
            <p>Total comments</p>
          </b-card-body>
        </b-card>
      </b-col>
      <b-col sm="6" lg="3">
        <b-card no-body class="bg-danger">
          <b-card-body class="pb-0">
            <h4 class="mb-0">{{sketchDetail.favourites && sketchDetail.favourites.length}}</h4>
            <p>Total favourites</p>
          </b-card-body>
        </b-card>
      </b-col>
    </b-row>
    <b-row>
      <b-col md="5">
        <b-card>
          <div slot="header">
            <strong>Sketch Media </strong>
          </div>
          <b-row>
            <b-col sm="12">
              <b-row>
                <b-col sm="12" class="ta-center pb-2">
                  <b-img thumbnail fluid :src="sketchDetail.url" class="img-sketch"/>
                </b-col>
                <b-col sm="12" class="ta-center pb-2">
                  <a class="btn btn-square btn-success" target="_blank" :href="sketchDetail.url">Download</a>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="12">
                  <b-form-input id="url" size="sm" type="text" placeholder="Url" :value="sketchDetail.url" disabled/>
                </b-col>
              </b-row>
            </b-col>
          </b-row>
        </b-card>
      </b-col>
      <b-col md="7">
        <b-card>
          <div slot="header">
            <strong>Sketch Detail </strong>
          </div>
          <b-row>
            <b-col sm="12">
              <b-row>
                <b-col sm="4">
                  <label>{{$t('sketch.LABELS.id')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="id" size="sm" type="text" placeholder="Id" :value="sketchDetail.id" disabled/>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('sketch.LABELS.name')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="name" size="sm" type="text" placeholder="Name" :value="sketchDetail.name" disabled/>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('sketch.LABELS.description')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="description" size="sm" type="text" placeholder="Description" :value="sketchDetail.description" disabled/>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('sketch.LABELS.createdAt')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="createdAt" size="sm" type="text" placeholder="Created At" :value="sketchDetail.createdAt | moment('dddd, MMMM Do YYYY')" disabled/>
                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('sketch.LABELS.userId')}}</label>
                </b-col>
                <b-col sm="8">
                  <span v-if="sketchDetail.user" class="form-control form-control-sm user-id">
                    <b-link :to="`/users/${sketchDetail.user.id}`">
                      {{ sketchDetail.user.id}}
                      <i class='fa fa-external-link'></i>
                    </b-link>
                  </span>
                  <span v-else>
                    N/A
                  </span>

                </b-col>
              </b-row>

              <b-row>
                <b-col sm="4">
                  <label>{{$t('sketch.LABELS.username')}}</label>
                </b-col>
                <b-col sm="8">
                  <b-form-input id="username" size="sm" type="text" placeholder="Username" :value="sketchDetail.user && sketchDetail.user.name" disabled/>
                </b-col>
              </b-row>
            </b-col>
          </b-row>
        </b-card>
      </b-col>
    </b-row>

    <b-row>
      <b-col lg="12">
        <c-table caption="<i class='fa fa-align-justify'></i> Sketch Likes"
         :items="sketchDetail.likes" :slots="likeFields" :fields="likeFields">
          <template slot="userId" slot-scope="row">
            <b-link :to="`/users/${row.data.item.userId}`">View profile</b-link>
          </template>
          <template slot="createdAt" slot-scope="row">
            {{row.data.item.createdAt | moment("from", "now")}}
          </template>
        </c-table>
      </b-col>
    </b-row>

    <b-row>
      <b-col lg="12">
        <c-table caption="<i class='fa fa-align-justify'></i> Sketch Comments"
         :items="sketchDetail.comments" :slots="commentFields" :fields="commentFields">
          <template slot="userId" slot-scope="row">
            <b-link :to="`/users/${row.data.item.userId}`">View profile</b-link>
          </template>
          <template slot="createdAt" slot-scope="row">
            {{row.data.item.createdAt | moment("from", "now")}}
          </template>
        </c-table>
      </b-col>
    </b-row>

    <b-row>
      <b-col lg="12">
        <c-table caption="<i class='fa fa-align-justify'></i> Sketch Favourites"
         :items="sketchDetail.favourites" :slots="favouriteFields" :fields="favouriteFields">
          <template slot="userId" slot-scope="row">
            <b-link :to="`/users/${row.data.item.userId}`">View profile</b-link>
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
    name: 'SketchDetail',
    components: {
      cTable
    },
    data: function() {
      return {
        likeFields: [
          {
            key: 'userId',
            label: this.$t('like.LABELS.userId'),
            sortable: false,
            customRender: true
          },
          {
            key: 'createdAt',
            sortable: false,
            label: this.$t('like.LABELS.createdAt'),
            customRender: true
          }
        ],
        commentFields: [
          {
            key: 'userId',
            label: this.$t('comment.LABELS.userId'),
            sortable: false,
            customRender: true
          },
          {
            key: 'createdAt',
            sortable: false,
            label: this.$t('comment.LABELS.createdAt'),
            customRender: true
          }
        ],
        favouriteFields: [
          {
            key: 'userId',
            label: this.$t('favourite.LABELS.userId'),
            sortable: false,
            customRender: true
          },
          {
            key: 'createdAt',
            sortable: false,
            label: this.$t('favourite.LABELS.createdAt'),
            customRender: true
          }
        ],
      }
    },
    async mounted() {
      let sketchId = this.$route.params.slug;
      await this.$store.dispatch('sketchModule/getDetail', { sketchId })
    },
    computed: {
      ...mapState({
        sketchDetail: state => state.sketchModule.detail
      })
    },
    methods: {
    }
  }
</script>
