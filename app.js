(() => {
  let currentCategory = 'all';
  let currentView = 'grid';
  let filterLoop = 'all';
  let filterVariant = 'all';
  let searchQuery = '';
  let sortMode = 'category';

  const $ = s => document.querySelector(s);
  const $$ = s => document.querySelectorAll(s);

  function getCatInfo(catId) {
    return CATEGORIES.find(c => c.id === catId);
  }

  function getFilePath(asset) {
    return `sound_effects/${asset.cat}/${asset.sub}/${asset.files.split(/\s+/)[0]}`;
  }

  function filterAssets() {
    let result = SOUND_ASSETS;
    if (currentCategory !== 'all') {
      result = result.filter(a => a.cat === currentCategory);
    }
    if (filterLoop === 'loop') {
      result = result.filter(a => a.loop);
    } else if (filterLoop === 'oneshot') {
      result = result.filter(a => !a.loop);
    }
    if (filterVariant === 'single') {
      result = result.filter(a => a.count === 1);
    } else if (filterVariant === 'multi') {
      result = result.filter(a => a.count > 1);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(a =>
        a.name.toLowerCase().includes(q) ||
        a.files.toLowerCase().includes(q) ||
        a.desc.toLowerCase().includes(q) ||
        a.sub.toLowerCase().includes(q) ||
        a.cat.toLowerCase().includes(q)
      );
    }
    return sortAssets(result);
  }

  function sortAssets(arr) {
    const copy = [...arr];
    switch (sortMode) {
      case 'name': return copy.sort((a, b) => a.name.localeCompare(b.name, 'zh'));
      case 'count-desc': return copy.sort((a, b) => b.count - a.count);
      case 'count-asc': return copy.sort((a, b) => a.count - b.count);
      default: return copy;
    }
  }

  function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.replace(regex, '<mark style="background:rgba(99,102,241,.3);color:#c7d2fe;border-radius:2px;padding:0 1px">$1</mark>');
  }

  function renderCategoryList() {
    const list = $('#categoryList');
    const totalCount = SOUND_ASSETS.reduce((s, a) => s + a.count, 0);
    let html = `<div class="cat-item cat-item-all ${currentCategory === 'all' ? 'active' : ''}" data-cat="all">
      <span class="cat-icon">📋</span>
      <span class="cat-name">全部音效</span>
      <span class="cat-count">${totalCount}</span>
    </div>`;
    CATEGORIES.forEach(cat => {
      html += `<div class="cat-item ${currentCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
        <span class="cat-icon">${cat.icon}</span>
        <span class="cat-name">${cat.name}</span>
        <span class="cat-count">${cat.count}</span>
      </div>`;
    });
    list.innerHTML = html;

    list.querySelectorAll('.cat-item').forEach(item => {
      item.addEventListener('click', () => {
        currentCategory = item.dataset.cat;
        render();
      });
    });
  }

  function renderStats() {
    const totalFiles = SOUND_ASSETS.reduce((s, a) => s + a.count, 0);
    const totalSubfolders = new Set(SOUND_ASSETS.map(a => `${a.cat}/${a.sub}`)).size;
    const loopCount = SOUND_ASSETS.filter(a => a.loop).reduce((s, a) => s + a.count, 0);
    const oneshotCount = totalFiles - loopCount;

    $('#totalSubfolders').textContent = totalSubfolders;
    $('#totalLoop').textContent = loopCount;

    $('#statCards').innerHTML = `
      <div class="stat-card"><span class="stat-label">总音效文件</span><span class="stat-value accent">${totalFiles}</span></div>
      <div class="stat-card"><span class="stat-label">大类数</span><span class="stat-value green">${CATEGORIES.length}</span></div>
      <div class="stat-card"><span class="stat-label">子分类数</span><span class="stat-value orange">${totalSubfolders}</span></div>
      <div class="stat-card"><span class="stat-label">循环音效</span><span class="stat-value accent">${loopCount}</span></div>
      <div class="stat-card"><span class="stat-label">单次音效</span><span class="stat-value green">${oneshotCount}</span></div>
    `;
  }

  function renderChartBars() {
    const maxCount = Math.max(...CATEGORIES.map(c => c.count));
    const container = $('#chartBars');
    container.innerHTML = CATEGORIES.map(cat => {
      const pct = (cat.count / maxCount * 100).toFixed(1);
      return `<div class="chart-bar-row">
        <span class="chart-bar-label" title="${cat.id} ${cat.name}">${cat.icon} ${cat.name}</span>
        <div class="chart-bar-track"><div class="chart-bar-fill" style="width:${pct}%"></div></div>
        <span class="chart-bar-value">${cat.count}</span>
      </div>`;
    }).join('');
  }

  function renderGrid(assets) {
    const grid = $('#soundGrid');
    if (assets.length === 0) {
      grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px 0;color:var(--text-muted);font-size:14px;">未找到匹配的音效资产</div>';
      return;
    }

    let html = '';
    let lastCat = '';
    const showGroupHeaders = currentCategory === 'all' && sortMode === 'category';

    assets.forEach(asset => {
      if (showGroupHeaders && asset.cat !== lastCat) {
        const catInfo = getCatInfo(asset.cat);
        html += `<div class="cat-group-header">
          <span class="cat-group-icon">${catInfo.icon}</span>
          <span class="cat-group-name">${catInfo.id} · ${catInfo.name}</span>
          <span class="cat-group-count">${catInfo.count} 个文件</span>
          <span class="cat-group-line"></span>
        </div>`;
        lastCat = asset.cat;
      }

      const catInfo = getCatInfo(asset.cat);
      html += `<div class="sound-card" data-cat="${asset.cat}" data-sub="${asset.sub}">
        ${currentCategory === 'all' ? '' : ''}
        <div class="sound-card-header">
          <span class="sound-card-name">${highlightText(asset.name, searchQuery)}</span>
          <span class="sound-card-count">×${asset.count}</span>
        </div>
        <div class="sound-card-meta">
          <span class="sound-card-tag">${catInfo.icon} ${asset.sub}</span>
          ${asset.loop ? '<span class="sound-card-tag loop">♻ LOOP</span>' : ''}
          ${asset.count > 1 ? `<span class="sound-card-tag">🎲 ${asset.count}变体</span>` : ''}
        </div>
        <div class="sound-card-files">${highlightText(asset.files, searchQuery)}</div>
        ${asset.desc ? `<div class="sound-card-desc">${highlightText(asset.desc, searchQuery)}</div>` : ''}
        <div class="sound-card-path">📁 ${asset.cat}/${asset.sub}/</div>
      </div>`;
    });

    grid.innerHTML = html;

    grid.querySelectorAll('.sound-card').forEach((card, i) => {
      card.addEventListener('click', () => {
        const asset = assets.filter(a => {
          if (showGroupHeaders) return true;
          return true;
        })[i];
        if (asset) showDetail(asset);
      });
    });
  }

  function renderTable(assets) {
    const tbody = $('#soundTableBody');
    if (assets.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;padding:40px;color:var(--text-muted);">未找到匹配的音效资产</td></tr>';
      return;
    }

    tbody.innerHTML = assets.map(asset => {
      const catInfo = getCatInfo(asset.cat);
      return `<tr>
        <td class="td-cat">${catInfo.icon} ${catInfo.name}</td>
        <td class="td-sub">${asset.sub}</td>
        <td class="td-name">${highlightText(asset.name, searchQuery)}</td>
        <td class="td-count">${asset.count}</td>
        <td class="td-files">${highlightText(asset.files, searchQuery)}</td>
        <td class="td-desc">${asset.desc ? highlightText(asset.desc, searchQuery) : '-'}</td>
        <td class="td-loop">${asset.loop ? '<span class="loop-badge loop-yes">LOOP</span>' : '<span class="loop-badge loop-no">ONE</span>'}</td>
      </tr>`;
    }).join('');
  }

  function showDetail(asset) {
    const catInfo = getCatInfo(asset.cat);
    const modal = $('#detailModal');
    const title = $('#detailTitle');
    const body = $('#detailBody');

    title.textContent = asset.name;

    const fileList = asset.files.split(/\s{2,}/).filter(Boolean);
    const fullPath = `sound_effects/${asset.cat}/${asset.sub}/`;

    body.innerHTML = `
      <div class="detail-section">
        <h4>所属分类</h4>
        <div class="detail-value">${catInfo.icon} ${catInfo.id} · ${catInfo.name} → <code style="font-family:'JetBrains Mono',monospace;color:var(--cyan);background:var(--cyan-bg);padding:2px 6px;border-radius:3px">${asset.sub}</code></div>
      </div>
      <div class="detail-section">
        <h4>完整路径</h4>
        <div class="detail-path-block">${fullPath}</div>
      </div>
      <div class="detail-section">
        <h4>文件列表 (${asset.count} 个)</h4>
        <div class="detail-files-list">
          ${fileList.map(f => `<div class="detail-file-item">📄 ${f}</div>`).join('')}
        </div>
      </div>
      <div class="detail-section">
        <h4>属性标签</h4>
        <div class="detail-tags">
          <span class="detail-tag">${catInfo.icon} ${catInfo.name}</span>
          <span class="detail-tag">${asset.sub}</span>
          ${asset.loop ? '<span class="detail-tag loop">♻ 无缝循环</span>' : '<span class="detail-tag">▶ 单次触发</span>'}
          ${asset.count > 1 ? `<span class="detail-tag">🎲 ${asset.count} 个变体</span>` : ''}
        </div>
      </div>
      ${asset.desc ? `<div class="detail-section">
        <h4>设计说明</h4>
        <div class="detail-value" style="font-size:13px;color:var(--text-secondary);line-height:1.8">${asset.desc}</div>
      </div>` : ''}
      <div class="detail-section">
        <h4>格式要求</h4>
        <div class="format-badges" style="margin-top:4px">
          <div class="format-badge"><span>48kHz</span>采样率</div>
          <div class="format-badge"><span>24bit</span>位深度</div>
          <div class="format-badge"><span>WAV</span>格式</div>
        </div>
      </div>
    `;

    modal.classList.remove('hidden');
  }

  function render() {
    renderCategoryList();
    const assets = filterAssets();

    const catInfo = currentCategory === 'all' ? null : getCatInfo(currentCategory);
    $('#sectionTitle').textContent = catInfo ? `${catInfo.icon} ${catInfo.name}` : '全部音效';
    const totalFileCount = assets.reduce((s, a) => s + a.count, 0);
    $('#resultCount').textContent = `${assets.length} 条记录 · ${totalFileCount} 个文件`;

    if (currentView === 'grid') {
      $('#soundGrid').classList.remove('hidden');
      $('#soundTableWrap').classList.add('hidden');
      renderGrid(assets);
    } else {
      $('#soundGrid').classList.add('hidden');
      $('#soundTableWrap').classList.remove('hidden');
      renderTable(assets);
    }
  }

  function init() {
    renderCategoryList();
    renderStats();
    renderChartBars();
    render();

    // View toggle
    $$('.view-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('.view-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentView = btn.dataset.view;
        render();
      });
    });

    // Sort
    $('#sortSelect').addEventListener('change', e => {
      sortMode = e.target.value;
      render();
    });

    // Search
    const searchInput = $('#globalSearch');
    let searchTimer;
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        searchQuery = searchInput.value.trim();
        render();
      }, 200);
    });

    // Ctrl+K shortcut
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
      if (e.key === 'Escape') {
        $('#namingModal').classList.add('hidden');
        $('#detailModal').classList.add('hidden');
        if (document.activeElement === searchInput) {
          searchInput.blur();
          searchQuery = '';
          searchInput.value = '';
          render();
        }
      }
    });

    // Filter chips
    $$('.chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const group = chip.dataset.filter;
        const value = chip.dataset.value;
        $$(`.chip[data-filter="${group}"]`).forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        if (group === 'loop') filterLoop = value;
        if (group === 'variant') filterVariant = value;
        render();
      });
    });

    // Naming modal
    $('#btnNamingRule').addEventListener('click', () => {
      $('#namingModal').classList.remove('hidden');
    });
    $('#closeNamingModal').addEventListener('click', () => {
      $('#namingModal').classList.add('hidden');
    });

    // Detail modal
    $('#closeDetailModal').addEventListener('click', () => {
      $('#detailModal').classList.add('hidden');
    });

    // Close modals on overlay click
    $$('.modal-overlay').forEach(overlay => {
      overlay.addEventListener('click', e => {
        if (e.target === overlay) overlay.classList.add('hidden');
      });
    });

    // Export
    $('#btnExport').addEventListener('click', exportCSV);
  }

  function exportCSV() {
    const assets = filterAssets();
    const BOM = '\uFEFF';
    let csv = BOM + '分类,子文件夹,音效名称,数量,文件命名,说明,循环,完整路径\n';
    assets.forEach(a => {
      const catInfo = getCatInfo(a.cat);
      const path = `sound_effects/${a.cat}/${a.sub}/`;
      csv += `"${catInfo.name}","${a.sub}","${a.name}",${a.count},"${a.files}","${a.desc}",${a.loop ? '是' : '否'},"${path}"\n`;
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `音效资产清单_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
