import BackendService from './BackendService';

export default class FavouriteService extends BackendService {
  convertFavourite(data) {
    var favourite = {};
    favourite.id = data.id;
    favourite.name = data.name;
    favourite.email = data.email;
    favourite.imageUrl = data.image_url;

    return favourite;
  }
}
