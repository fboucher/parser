const cheerio = require('../../node_modules/cheerio');

const cleanVoidTags = html => {
  if (typeof html !== 'string') return html;
  return html
    .replace(/<img([^>]*)><\/img>/gi, '<img$1>')
    .replace(/<br([^>]*)><\/br>/gi, '<br$1>')
    .replace(/<hr([^>]*)><\/hr>/gi, '<hr$1>')
    .replace(/<input([^>]*)><\/input>/gi, '<input$1>')
    .replace(/<meta([^>]*)><\/meta>/gi, '<meta$1>')
    .replace(/<link([^>]*)><\/link>/gi, '<link$1>')
    .replace(/<embed([^>]*)><\/embed>/gi, '<embed$1>')
    .replace(/<source([^>]*)><\/source>/gi, '<source$1>')
    .replace(/<area([^>]*)><\/area>/gi, '<area$1>')
    .replace(/<base([^>]*)><\/base>/gi, '<base$1>')
    .replace(/<col([^>]*)><\/col>/gi, '<col$1>')
    .replace(/<param([^>]*)><\/param>/gi, '<param$1>')
    .replace(/<track([^>]*)><\/track>/gi, '<track$1>')
    .replace(/<wbr([^>]*)><\/wbr>/gi, '<wbr$1>');
};

const wrapper = {};
Object.keys(cheerio).forEach(key => {
  if (key !== 'load') {
    Object.defineProperty(wrapper, key, {
      get: () => cheerio[key],
      enumerable: true,
      configurable: true,
    });
  }
});

wrapper.load = function(content, options, isDocument) {
  const mergedOptions = Object.assign({ _useHtmlParser2: true }, options);
  const $ = cheerio.load(content, mergedOptions, isDocument);

  // Wrap $.html and $.fn.html to clean void tags
  const originalHtml = $.html;
  $.html = function(selector, opts) {
    const rawHtml = originalHtml.call($, selector, opts);
    return cleanVoidTags(rawHtml);
  };
  const originalFnHtml = $.fn.html;
  $.fn.html = function(html) {
    if (html !== undefined) {
      return originalFnHtml.call(this, html);
    }
    const rawHtml = originalFnHtml.call(this);
    return cleanVoidTags(rawHtml);
  };

  return $;
};
wrapper.default = wrapper;
Object.defineProperty(wrapper, '__esModule', { value: true });

module.exports = wrapper;
