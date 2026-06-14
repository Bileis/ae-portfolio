(function () {
  'use strict';

  var filterTabs = document.getElementById('filter-tabs');
  var grid = document.getElementById('masonry-grid');
  var emptyState = document.getElementById('empty-state');

  if (!filterTabs || !grid) return;

  var tabs = filterTabs.querySelectorAll('.filter-tab');
  var items = Array.from(grid.querySelectorAll('.grid-item'));

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var filter = this.getAttribute('data-filter');

      // 更新 active 状态
      tabs.forEach(function (t) { t.classList.remove('active'); });
      this.classList.add('active');

      var visibleCount = 0;

      items.forEach(function (item) {
        var cat = item.getAttribute('data-category');
        if (filter === '全部' || cat === filter) {
          item.classList.remove('hidden');
          item.style.position = '';
          visibleCount++;
        } else {
          item.classList.add('hidden');
        }
      });

      // 空状态
      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    });
  });
})();
