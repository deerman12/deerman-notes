'use strict';

const { posix } = require('node:path');

hexo.extend.generator.register('empty-blog', function ({ posts }) {
  if (posts.length) return [];

  const pages = [{
    path: posix.join(this.config.archive_dir, 'index.html'),
    layout: 'archive',
    data: { archive: true, posts },
  }];

  // The standard index generator already creates a page with pagination disabled.
  if (this.config.index_generator.per_page) {
    pages.push({
      path: posix.join(this.config.index_generator.path || '', 'index.html'),
      layout: 'index',
      data: { __index: true, posts },
    });
  }

  return pages;
});
