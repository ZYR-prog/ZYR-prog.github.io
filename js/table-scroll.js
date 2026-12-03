/* 给正文表格自动包裹 .table-wrap 容器，实现横向滚动（电脑端 + 手机端）。
   表格保持原生 display:table，由外层容器滚动。
   首次加载与 pjax 切换页面都会执行，且幂等（已包裹的跳过）。 */
(function () {
  function wrapTables() {
    var containers = document.querySelectorAll('.article-container');
    containers.forEach(function (container) {
      var tables = container.querySelectorAll('table');
      tables.forEach(function (t) {
        // 跳过代码块（highlight）内部的表格，避免破坏代码高亮布局
        if (t.closest('figure.highlight')) return;

        // 已包裹：只补容器标记，避免重复包裹
        if (t.parentElement && t.parentElement.classList.contains('table-wrap')) {
          container.classList.add('has-table');
          return;
        }

        var wrap = document.createElement('div');
        wrap.className = 'table-wrap';
        t.parentNode.insertBefore(wrap, t);
        wrap.appendChild(t);

        // 手机端样式据此取消文章容器的横向裁剪
        container.classList.add('has-table');
      });
    });
  }

  // 首次加载
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wrapTables);
  } else {
    wrapTables();
  }

  // pjax 切换页面后重新处理
  document.addEventListener('solitude:afterNavigate', wrapTables);
  document.addEventListener('pjax:complete', wrapTables);
})();
