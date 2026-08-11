// require() bundles the image file into the app itself.
// That is what makes these local images: they load with no internet
// connection, unlike an Image with a uri pointing at a website.
export const avatars = [
  require('./avatar-1.png'),
  require('./avatar-2.png'),
  require('./avatar-3.png'),
];
