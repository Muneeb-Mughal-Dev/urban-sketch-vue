<template>
  <nav class="sidebar-wrapper" :class="isMobileSize || nameLeftSlider === 'followers' ? 'active' : ''">
    <div class="sidebar-wrapper-header">
    </div>
    <div class="sidebar-wrapper-header2">
      <a class="btn btn-sm btn-back-sidebar" href="#/currentProfile">
        <i class="fas fa-caret-left fs-lg"></i>
      </a>
      <div class="sidebar-wrapper-header2-title">
        <span class="tc-green">Followers</span>
      </div>
      <a class="btn btn-sm btn-close-sidebar" href="#/">
        <i class="fas fa-times fs-lg"></i>
      </a>
    </div>
    <div class="card hovercard">
      <div class="info">
        <div class="container">
          <div class="row">
            <div class="col-md-12">
              <div class="row header-title">
                <div class="col-md-12">
                  <div class="header-title-left">
                    <h4 class="mt-4">Your Followers</h4>
                    <span class="fs-sm tc-green">You have {{follows.length}} followers</span>
                  </div>
                </div>
              </div>

              <div class="row">
                <div class="col-md-12 follow-title-item">
                  <div class="media">
                    <div class="media-body follow-item-body">
                      <div class="row">

                        <div class="col-md-6 follow-item-user">
                        </div>
                        <div class="col-md-3 follow-item-flow">
                          Follow/Unfollow
                        </div>
                        <div class="col-md-3 follow-item-block">
                          Block
                        </div>

                      </div>
                    </div>
                  </div>
                </div>

                <div class="col-md-12 follow-item" v-for="(item, index) in follows" :key="index">
                  <div class="media">
                    <img class="d-flex follow-item-img rounded-circle" :src="item.imageUrl" alt="">
                    <div class="media-body follow-item-body">
                      <div class="row">

                        <div class="col-md-6 follow-item-user">
                          <span class="tc-green">@{{item.followingUserName}}</span>
                        </div>

                        <div class="col-md-3 follow-item-flow">
                          <a class="btn-follow" :class="item.value == 0 ? 'active' : ''"  @click="updateFollow(item)">
                            <i class="fas fa-eye"></i>
                          </a>
                        </div>

                        <div class="col-md-3 follow-item-block">
                          <a class="btn-block" :class="item.blockFollower == 0 ? 'active' : ''" @click="showModalBlock(item)">
                            <i class="fas fa-ban"></i>
                          </a>
                        </div>

                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </div>

    <b-modal ref="modalBlockRef">
      <div class="d-block text-center">
        <img class="img-confirm" src="../../../static/images/confirm-icon.svg">
        <h6>Are you sure you want to block {{userBlock.followingUserName}}?</h6>
      </div>
      <div slot="modal-footer">
        <b-btn size="md" class="btn-cancel" @click="$refs.modalBlockRef.hide()">
          Cancel
        </b-btn>
        <b-btn size="md" class="btn-yes" @click="updateBlock">
          Yes
        </b-btn>
      </div>
    </b-modal>
  </nav>
</template>

<script>
  import {
    mapState,
    mapActions
  } from "vuex";

  export default {
    name: "c-follows",
    data() {
      return {
        follows: [],
        userBlock: {}
      };
    },
    mounted() {
      this.onRefresh();
    },
    created() {
      setTimeout(() => {
        this.setLeftSliderName({name: 'followers'});
      }, 100);
    },
    computed: {
      ...mapState({
        isMobileSize: state => state.isMobileSize,
        nameLeftSlider: state => state.nameLeftSlider,
        userId: state => state.authModule.id,
      }),
    },
    methods: {
      ...mapActions({
        setLeftSliderName: "setLeftSliderName",
        loadAllFollower: "followModule/loadAllFollower",
        updateBlockAction: "followModule/updateBlock",
        updateFollowAction: "followModule/updateFollow"
      }),

      onRefresh() {
        this.loadAllFollower({userId: this.userId})
          .then(data => {
            this.follows = data;
          })
          .catch(error => {
            this.$follow.error("Get all followers", error.message || error);
          });
      },

      updateFollow(item) {
        this.updateFollowAction({
          userId: this.userId,
          data: {
            followingUserId: item.followerUserId,
            value: 1,
          }
        })
        .then(data => {
          this.onRefresh();
          this.$Notification.notifyTemplateV1({
              text: 'You Followed',
              data: {
                  icon: 'fas fa-bookmark',
                  clickIcon: () => {},
                  clickName: '',
                  href: '#',
                  click: () => {}
              }
          });
        })
        .catch(error => {
          this.$Notification.error("Update follow", error.message || error);
        })
      },

      updateBlock() {
        var valueUpdate = this.userBlock.blockFollower == 1 ? 0 : 1;

        this.updateBlockAction({
          userId: this.userId,
          data: {
            followerUserId: this.userBlock.followerUserId,
            blockFollower: valueUpdate,
          }
        })
        .then(data => {
          this.onRefresh();
          this.$Notification.notifyTemplateV1({
              text: `You Blocked ${this.userBlock.followingUserName}`,
              data: {
                  icon: 'fas fa-ban',
                  clickIcon: () => {},
                  clickName: '',
                  href: '#',
                  click: () => {}
              }
          });

          this.$refs.modalBlockRef.hide();
        })
        .catch(error => {
          this.$Notification.error("Update block", error.message || error);
          this.$refs.modalBlockRef.hide();
        })
      },

      showModalBlock(data) {
        this.userBlock = data;
        if (data.blockFollower) {
          this.updateBlock();
        } else {
          this.$refs.modalBlockRef.show();
        }

      },
    }
  };
</script>

<style scoped>
  .sidebar-wrapper {
    font-family: Montserrat-Medium;
  }
  .header-title {
    padding-bottom: 2rem;
  }

  .header-title-left {
    float: left;
  }

  .card.hovercard .cardheader {
    background: #fff;
    background-size: cover;
    height: 40px;
    box-shadow: 0px 2px 8px 2px rgba(0, 0, 0, 0.18), 0px 4px 12px -7px rgba(0, 0, 0, 0.15);
  }

  .card.hovercard {
    text-align: left;
  }

  .follow-item {
    padding-bottom: 1rem;
  }

  .follow-item-img {
    margin-right: .5rem;
    width: 50px;
  }

  .sidebar-wrapper .card.hovercard .info {
    padding: 5px 0px 0px 10px;
  }

  .btn-follow {
    color: #000F9F !important;
  }
  .btn-follow.active {
    color: #ACACAC !important;
  }
  .btn-block {
    color: #C10230 !important;
  }
  .btn-block.active {
    color: #ACACAC !important;
  }
  .follow-title-item .follow-item-user {
    margin-top: 0;
  }
  .follow-item-user {
    margin-top: 1rem;
    width: 50%;
  }
  .follow-title-item .follow-item-flow {
    margin-top: 0;
    font-size: .65rem;
    padding-left: 35px;
  }
  .follow-item-flow {
    margin-top: 1rem;
    width: 25%;
    padding: 0;
    text-align: center;
  }
  .follow-title-item .follow-item-block {
    margin-top: 0;
    font-size: .65rem;
    padding-left: 10px;
  }
  .follow-item-block {
    margin-top: 1rem;
    width: 25%;
    padding: 0;
    text-align: center;
  }

  @media (max-width: 575.98px) {
    .sidebar-wrapper.active {
      width: 100%;
    }
    .sidebar-wrapper .sidebar-wrapper-header,
    .sidebar-wrapper .sidebar-wrapper-header2 {
      display: none;
    }
    .sidebar-wrapper .card.hovercard {
      padding-top: 60px;
    }
    .info {
      overflow-y: scroll
    }
    .div-edit-profile {
      width: 35%;
      padding-top: 60px;
      padding-right: 5px;
    }
    .div-account {
      width: 35%;
      padding-top: 60px;
      padding-left: 5px;
    }
    .div-avatar {
      width: 30%;
      padding-right: 0px;
      padding-left: 0px;
    }
    .sidebar-wrapper .card.hovercard .avatar img {
      width: 100px;
      height: 100px;
    }
    .sidebar-wrapper .card.hovercard .avatar {
      top: -50px;
      margin-bottom: -50px;
    }
    .btn-edit-profile {
      color: #464646;
      font-size: 0.80rem;
      font-weight: bold;
    }
    .btn-account {
      color: #464646;
      font-size: 0.80rem;
      font-weight: bold;
    }
    .sidebar-wrapper .card.hovercard .info .title {
      font-size: 0.75rem;
    }
    .profile-name,
    .profile-desc,
    .profile-socicon {
      font-size: 0.75rem;
    }
    .gallery-item {
      width: 50%;
    }
    .btn-delete-sketch i {
      font-size: 1em;
    }
    .div-go-to-follows {
      width: 60%;
      font-size: .75rem;
    }
    .div-go-to-edit-feed {
      width: 40%;
      font-size: .75rem;
    }
    .header-title h4 {
      font-size: 1rem;
    }
    .header-title span {
      font-size: .75rem;
    }
    .follow-item-img {
      margin-right: .5rem;
      width: 40px;
    }
    .follow-item-user {
      margin-top: .75rem;
      width: 50%;
    }
    .follow-title-item .follow-item-flow {
      padding-left: 0;
      padding-right: 0;
    }
    .follow-item-flow {
      margin-top: .75rem;
      width: 30%;
      padding-right: 22px;
    }
    .follow-item-block {
      margin-top: .75rem;
      width: 20%;
    }
  }

  @media (min-width: 576px) {
    .info {
      width: 100%;
      height: calc(100% - 125px);
      overflow-y: scroll
    }
    .info::-webkit-scrollbar-track {
      -webkit-box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
      box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3);
      background-color: #F5F5F5;
    }
    .info::-webkit-scrollbar {
      width: 10px;
      background-color: #F5F5F5;
    }
    .info::-webkit-scrollbar-thumb {
      background-color: #707070;
      border: 2px solid #999999;
    }
  }
</style>
