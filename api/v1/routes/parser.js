import { URL } from 'url';
import { parse as parseQuery } from 'querystring';

const parseUrl = (url) => {
  const parsedUrl = new URL(url);
  const parsedQuery = parseQuery(parsedUrl.search);

  return {
    protocol: parsedUrl.protocol.replace(':', ''),
    host: parsedUrl.host,
    path: parsedUrl.pathname,
    query: parsedQuery,
    fragment: parsedUrl.hash,
  };
};

export default parseUrl;