(() => {
  "use strict";
  try {
    window.WPPConfig = Object.assign({
      disableGoogleAnalytics: true,
      sendStatusToDevice: false,
      syncAllStatus: false,
      linkPreviewApiServers: []
    }, window.WPPConfig || {});
  } catch (e) {}
})();
