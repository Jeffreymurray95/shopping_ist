module.exports = {
  publicPath: process.env.NODE_ENV === 'production' ? '/shopping_ist/' : '/',
  productionSourceMap: false,
  pwa: {
    name: "Avery Murray · NC State '26",
    themeColor: '#cc0000',
    msTileColor: '#cc0000',
    workboxOptions: {
      skipWaiting: true,
      clientsClaim: true
    }
  }
};
