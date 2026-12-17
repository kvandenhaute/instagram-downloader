export const INSTAGRAM_ORIGIN = 'https://www.instagram.com';

// The x-ig-app-id of the Instagram web app; the API answers 400 without it.
export const INSTAGRAM_WEB_APP_ID = '936619743392459';

// Instagram moved its GraphQL endpoint from /graphql/query to /api/graphql; the
// old path now returns the HTML of the page.
export const GRAPHQL_PATH = '/api/graphql';
