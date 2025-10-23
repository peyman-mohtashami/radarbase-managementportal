// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
// import { NgxLoggerLevel } from "ngx-logger";
// import packageJson from '../../package.json';

export const environment = {
    production: false,
    version: "2.1.3", // packageJson.version,
    // BASE_HREF: '/rest-sources/authorizer/',
    // BASE_HREF: '/management-portal/',
    // base url of the rest-sources authorizer app
    // backendBaseUrl: 'https://radar-k3s-test.thehyve.net/rest-sources/backend',
    // If user validation is enabled
    // doValidate: false,
    // Grant-type of authorization
    // authorizationGrantType: 'password',
    // cookies: true,
    // Client id of the authorizer app.
    // appClientId: 'radar_rest_sources_authorizer',
    // Client secret of the authorizer app.
    // appClientSecret: '',
    // Callback URL registered in MP.
    // authCallbackUrl: 'http://localhost:8080/login',
    // Management Portal URL.
    // authBaseUrl: 'https://radar-k3s-test.thehyve.net/managementportal/oauth',
    // authBaseUrl: 'http://localhost:8080/api/account',
    // Config json URL
    configUrl: 'assets/config/config.json', //'assets/static/app-config.json', //https://raw.githubusercontent.com/peyman-mohtashami/ngx-translation-test/main',
    // Theme json URL
    // themeJsonUrl: 'assets/static/theme-config.json',
    // Locale json URL
    // localeJsonUrl: 'assets/static/locale-config.json',
    // logging: {
    //     level: NgxLoggerLevel.DEBUG,
    //     // serverLogLevel: NgxLoggerLevel.ERROR,
    //     // serverLoggingUrl: 'https://my-ferb-test-one.free.beeceptor.com/logs',
    // }
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
