'use strict';

const plugin = {};

plugin.removeEmailInterstitial = async function (data) {
    // data.interstitials is an array of interstitial step objects
    // Remove any interstitial whose template references the email step
    if (Array.isArray(data.interstitials)) {
        data.interstitials = data.interstitials.filter(
            (interstitial) => interstitial.template !== 'partials/email_update'
        );
    }
    return data;
};

module.exports = plugin;
