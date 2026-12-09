/* GameMate — 数据 + 轻交互
   纯静态：过滤、收藏切换、表单校验、详情切换等
*/

// ---- 模拟数据 ----
const GAMES = [
  { id: 'lol',   name: '英雄联盟',  icon: '英' },
  { id: 'val',   name: '无畏契约',  icon: '契' },
  { id: 'pubg',  name: '和平精英',  icon: '和' },
  { id: 'delta', name: '三角洲行动', icon: '三' },
  { id: 'steam', name: 'Steam 游戏', icon: 'S' },
  { id: 'naraka', name: '永劫无间', icon: '劫' },
  { id: 'cs2',   name: 'CS2',        icon: 'C' },
  { id: 'mc',    name: '我的世界',  icon: '世' },
  { id: 'hok',   name: '王者荣耀',  icon: '王' },
];

const DEVICES = [
  { id: 'pc',  label: 'PC / 主机' },
  { id: 'mob', label: '手游' },
];

const MODES = ['排位', '匹配', '娱乐', '开黑', '新手友好'];

const TAGS = [
  { id: 'teamplay', label: '团队协作', color: 'tag-accent' },
  { id: 'patient',  label: '耐心友好', color: 'tag-green' },
  { id: 'chatty',   label: '活泼话多', color: 'tag-pink' },
  { id: 'calm',     label: '沉稳冷静', color: 'tag-purple' },
  { id: 'voice',    label: '语音开麦', color: 'tag-orange' },
  { id: 'newbie',   label: '带新手',   color: 'tag-green' },
  { id: 'strategy', label: '战术流',   color: 'tag-accent' },
];

// 头像用昵称首字 + 稳定色相，避免依赖 emoji 字体
const AVATAR_HUES = [190, 265, 330, 20, 150, 210];

// ---- 6 个陪玩 / 组队 示例卡片 ----
const POSTS = [
  {
    id: 1,
    type: 'team',          // team | play
    name: '晚风不凉',
    game: 'lol',
    device: 'pc',
    mode: '排位',
    tags: ['teamplay','voice','calm'],
    time: '今晚 19:00-23:00',
    slot: 'night',
    intro: '青铜新赛季上分，缺一个能补位的辅助，心态好最重要～输赢不重要开心就好。',
    price: null,
  },
  {
    id: 2,
    type: 'play',
    name: '星辞Sora',
    game: 'val',
    device: 'pc',
    mode: '娱乐',
    tags: ['chatty','voice','newbie'],
    time: '周末全天在线',
    slot: 'weekend',
    intro: '萌新友好！主玩决斗位，陪你开黑唠嗑不骂人。一起欢乐最重要～',
    price: 30,
  },
  {
    id: 3,
    type: 'team',
    name: '橘子汽水',
    game: 'pubg',
    device: 'pc',
    mode: '开黑',
    tags: ['teamplay','patient'],
    time: '每晚 20:00 后',
    slot: 'night',
    intro: '三缺一！吃鸡小分队再组一个队友，段位不限，会标点会听指挥就行。',
    price: null,
  },
  {
    id: 4,
    type: 'play',
    name: '云栖Violet',
    game: 'delta',
    device: 'pc',
    mode: '娱乐',
    tags: ['calm','newbie'],
    time: '周二周四全天',
    slot: 'week',
    intro: '烽火地带和全面战场都能约，跑刀摸金或团队配合都行，新手路线我带，轻松不催进度。',
    price: 25,
  },
  {
    id: 5,
    type: 'team',
    name: '木棉不是棉花',
    game: 'steam',
    device: 'pc',
    mode: '开黑',
    tags: ['strategy','patient','voice'],
    time: '随缘在线',
    slot: 'anytime',
    intro: 'Steam 联机游戏都可以约，双人成行、胡闹厨房或生存建造都行，找合得来的队友一起开黑。',
    price: null,
  },
  {
    id: 6,
    type: 'play',
    name: '夜巡者Nox',
    game: 'naraka',
    device: 'pc',
    mode: '排位',
    tags: ['calm','strategy','voice'],
    time: '固定周三六',
    slot: 'week',
    intro: '传火陪玩！太刀/阔刀双修，带你练振刀节奏，娱乐心态但认真教学。',
    price: 40,
  },
  {
    id: 7,
    type: 'team',
    name: '南风知意',
    game: 'hok',
    device: 'mob',
    mode: '开黑',
    tags: ['chatty','teamplay','newbie'],
    time: '今晚 20:00 后',
    slot: 'night',
    intro: '王者峡谷四缺一，来个会游走的队友！输赢随缘，主要是想找人边打边唠。',
    price: null,
  },
];

// ---- 工具 ----
const $ = (s, ctx=document) => ctx.querySelector(s);
const $$ = (s, ctx=document) => [...ctx.querySelectorAll(s)];
const favIds = new Set([2, 4, 6]); // 初始收藏

function findGame(id) { return GAMES.find(g => g.id === id); }
function findTag(id) { return TAGS.find(t => t.id === id); }
function findPost(id) { return POSTS.find(p => p.id === id); }
function gameImage(game) {
  return game?.id ? `<img src="assets/game-${game.id}.jpg" alt="${game.name}游戏画面" loading="lazy">` : '';
}
const AVATAR_IMAGES = {
  '晚风不凉': 'assets/avatar-wanfeng.jpg',
  '星辞Sora': 'assets/avatar-xingci.jpg',
  '橘子汽水': 'assets/avatar-juzi.jpg',
  '云栖Violet': 'assets/avatar-yunqi.jpg',
  '木棉不是棉花': 'assets/avatar-mumian.jpg',
  '夜巡者Nox': 'assets/avatar-yexun.jpg',
  '南风知意': 'assets/avatar-nanfeng.jpg',
  '小熊软糖': 'assets/avatar-xiaoxiong.jpg',
  '迷路的蘑菇': 'assets/avatar-mogu.jpg',
  '不圆的团子': 'assets/avatar-tuanzi.jpg',
  '夜雨听蝉': 'assets/avatar-yeyu.jpg',
};

function avatarFor(name) {
  const idx = [...name].reduce((a, c) => a + c.charCodeAt(0), 0) % AVATAR_HUES.length;
  return {
    hue: AVATAR_HUES[idx],
    src: AVATAR_IMAGES[name] || 'assets/avatar-wanfeng.jpg',
  };
}
function avatarImage(name) {
  return `<img src="${avatarFor(name).src}" alt="${name}的头像" loading="lazy">`;
}
function avatarHTML(name, cls) {
  const a = avatarFor(name);
  return `<div class="${cls}" style="--h:${a.hue}">${avatarImage(name)}</div>`;
}

// ---- 渲染卡片 ----
function renderPostCard(post) {
  const game = findGame(post.game) || {};
  const tags = post.tags.map(id => findTag(id)).filter(Boolean);
  const isPlay = post.type === 'play';
  const badges = [
    `<span class="badge badge--device">${post.device === 'pc' ? 'PC 端' : '手游'}</span>`,
    ...tags.map(t => `<span class="badge badge--tag ${t.color}">#${t.label}</span>`)
  ].join('');

  const priceHtml = isPlay
    ? `<div class="post-card__price"><span class="post-card__price-num">¥${post.price}</span><span class="post-card__price-unit">/ 局起</span></div>`
    : `<div class="post-card__time">${post.time}</div>`;

  const href = isPlay ? 'detail.html?id=' + post.id : 'detail.html?id=' + post.id;

  return `
  <a class="post-card" href="${href}" data-type="${post.type}" data-game="${post.game}" data-device="${post.device}">
    <div class="post-card__head">
      ${avatarHTML(post.name, 'post-card__avatar')}
      <div class="post-card__user">
        <div class="post-card__name">
          ${post.name}
          <span class="post-card__name-chip ${isPlay ? 'chip-coach' : 'chip-leader'}">${isPlay ? '陪玩' : '招募'}</span>
        </div>
        <div class="post-card__meta">${post.time}</div>
      </div>
    </div>

    <div class="post-card__game">
      <div class="post-card__game-icon">${gameImage(game)}</div>
      <div class="post-card__game-info">
        <div class="post-card__game-name">${game.name || post.game}</div>
        <div class="post-card__game-sub">${post.mode}</div>
      </div>
    </div>

    <div class="post-card__badges">${badges}</div>
    <p class="post-card__desc">${post.intro}</p>

    <div class="post-card__foot ${isPlay ? '' : 'post-card__foot--team'}">
      ${priceHtml}
      <span class="post-card__action">${isPlay ? '立即预约' : '查看详情'} →</span>
    </div>
  </a>`;
}

function renderGrid(containerSelector, posts) {
  const el = $(containerSelector);
  if (!el) return;
  el.innerHTML = posts.map(renderPostCard).join('');
}

// ---- 首页：类型切换 + 热门游戏快捷筛选（两个维度叠加） ----
const homeState = { type: 'all', game: 'all' };

function applyHomeFilter() {
  const grid = $('#home-grid');
  if (!grid) return;
  const list = POSTS.filter(p =>
    (homeState.type === 'all' || p.type === homeState.type) &&
    (homeState.game === 'all' || p.game === homeState.game)
  );
  const typeLabel = { all: '全部搭子', team: '组队招募', play: '娱乐陪玩' }[homeState.type];
  const g = homeState.game === 'all' ? null : findGame(homeState.game);
  const titleEl = $('#home-title');
  if (titleEl) titleEl.textContent = g ? `${g.name} · ${typeLabel}` : typeLabel;
  if (!list.length) {
    grid.innerHTML = `<div class="empty-hint">这个组合下还没有帖子，换个游戏或类型试试？</div>`;
    return;
  }
  renderGrid('#home-grid', list);
}

function setupHomeToggle() {
  const btns = $$('.nav__toggle-btn');
  if (!$('#home-grid')) return;
  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      homeState.type = btn.dataset.type;
      applyHomeFilter();
    });
  });
}

function setupGameStrip() {
  const row = $('#game-strip-row');
  if (!row) return;
  const chips = [{ id: 'all', name: '全部', icon: '全' }, ...GAMES];
  row.innerHTML = chips.map(g => {
    const count = g.id === 'all' ? POSTS.length : POSTS.filter(p => p.game === g.id).length;
    return `<button class="game-chip ${g.id === 'all' ? 'is-active' : ''}" data-game="${g.id}">
      <span class="game-chip__icon">${g.id === 'all' ? '全' : gameImage(g)}</span>
      <span class="game-chip__name">${g.name}</span>
      <span class="game-chip__count">${count}</span>
    </button>`;
  }).join('');
  row.querySelectorAll('.game-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      row.querySelectorAll('.game-chip').forEach(c => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      homeState.game = chip.dataset.game;
      applyHomeFilter();
    });
  });
}

// ---- 筛选页：类型 / 游戏 / 设备 / 时段 / 模式 五维筛选 ----
function setupFilterPage() {
  const grid = $('#filter-results');
  if (!grid) return;
  const state = { type: 'all', game: 'all', device: 'all', time: 'all', mode: 'all' };
  const opts = $$('.sidebar__opt');
  const navBtns = $$('.nav__toggle-btn');

  function syncUI() {
    opts.forEach(o => o.classList.toggle('is-selected', o.dataset.val === state[o.dataset.key]));
    navBtns.forEach(b => b.classList.toggle('is-active', b.dataset.type === state.type));
  }

  function apply() {
    const list = POSTS.filter(p =>
      (state.type === 'all'   || p.type === state.type) &&
      (state.game === 'all'   || p.game === state.game) &&
      (state.device === 'all' || p.device === state.device) &&
      (state.time === 'all'   || p.slot === state.time) &&
      (state.mode === 'all'   || p.mode === state.mode)
    );
    const count = $('#filter-count');
    if (count) count.textContent = list.length;
    if (!list.length) {
      grid.innerHTML = `<div class="empty-hint">没有匹配的帖子，试试换个筛选条件？</div>`;
      return;
    }
    grid.innerHTML = list.map(renderPostCard).join('');
  }

  opts.forEach(opt => {
    opt.addEventListener('click', () => {
      state[opt.dataset.key] = opt.dataset.val;
      syncUI();
      apply();
    });
  });

  // 顶部 组队/陪玩 切换与侧栏"帖子类型"双向同步
  navBtns.forEach(b => {
    b.addEventListener('click', () => {
      state.type = b.dataset.type;
      syncUI();
      apply();
    });
  });

  // 重置筛选（顶部链接 + 侧栏底部按钮共用）
  $$('.reset').forEach(btn => btn.addEventListener('click', (e) => {
    e.preventDefault();
    Object.keys(state).forEach(k => state[k] = 'all');
    syncUI();
    apply();
  }));

  syncUI();
  apply();
}

// ---- 详情页 ----
function setupDetailPage() {
  const main = $('#detail-main');
  if (!main) return;
  const params = new URLSearchParams(location.search);
  const post = findPost(Number(params.get('id'))) || POSTS[0];
  const game = findGame(post.game) || {};
  const isPlay = post.type === 'play';
  const typeLabel = isPlay ? '陪玩帖子' : '组队招募';
  const typeClass = isPlay ? 'detail-hero__type--play' : 'detail-hero__type--team';
  const tags = post.tags.map(id => findTag(id)).filter(Boolean);

  main.innerHTML = `
  <div class="detail-layout">
    <!-- 左列：主信息 -->
    <div class="detail-main-col">
      <div class="detail-hero__main">
        <span class="${typeClass} detail-hero__type">${typeLabel}</span>
        <h1 class="detail-hero__title">${game.name || post.game} ${isPlay ? '陪玩' : '组队'} · ${post.mode}</h1>
        <p class="detail-hero__intro">${post.intro}</p>
      </div>

      <div class="detail-section">
        <h3 class="detail-section__title">游戏信息</h3>
        <div class="info-grid">
          <div class="info-item"><div class="info-item__label">游戏</div><div class="info-item__value info-item__game">${gameImage(game)}<span>${game.name}</span></div></div>
          <div class="info-item"><div class="info-item__label">设备</div><div class="info-item__value">${post.device === 'pc' ? 'PC / 主机' : '手游'}</div></div>
          <div class="info-item"><div class="info-item__label">模式</div><div class="info-item__value">${post.mode}</div></div>
          <div class="info-item"><div class="info-item__label">可上线时段</div><div class="info-item__value">${post.time}</div></div>
        </div>

        <h3 class="detail-section__title" style="margin-top:var(--sp-8)">个人标签</h3>
        <div class="post-card__badges" style="margin-bottom:var(--sp-2)">
          ${tags.map(t => `<span class="badge badge--tag ${t.color}">#${t.label}</span>`).join('')}
        </div>
      </div>

      <div class="detail-section">
        <h3 class="detail-section__title">自我介绍</h3>
        <p style="font-size:var(--fs-md);color:var(--text-secondary);line-height:1.8">
          Hi 我是 ${post.name}，${isPlay ? '主玩陪玩，娱乐为主不肝段位' : '主玩组队，看重氛围和团队配合'}。
          平时${post.device === 'pc' ? 'PC' : '手机'}开${post.game}，${post.time.includes('今晚') ? '晚上' : '有空的时候'}都能上线。
          ${tags.some(t => t.id === 'voice') ? '习惯开麦一起唠，轻松快乐最重要。' : '不开麦也可以，打字沟通没问题～'}
          欢迎来私信具体聊！
        </p>
      </div>

      <div class="detail-section">
        <h3 class="detail-section__title">评论留言</h3>
        <div class="comment-form">
          <input class="comment-form__input" placeholder="说点什么吧…" />
          <button class="btn btn--primary" style="height:44px;padding:0 24px">发送</button>
        </div>
        <div class="review-list">
          <div class="review-item">
            <div class="review-item__head">
              ${avatarHTML('小熊软糖', 'review-item__avatar')}
              <div>
                <div class="review-item__name">小熊软糖</div>
                <div class="review-item__time">3 小时前</div>
              </div>
            </div>
            <div class="review-item__text">求带！今晚缺一个！</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 右列：发布者 / 价格行动 / 评价 -->
    <aside class="detail-side-col">
      <div class="detail-card">
        <div class="detail-card__avatar-row">
          ${avatarHTML(post.name, 'detail-card__avatar')}
          <div class="detail-card__user-info">
            <div class="detail-card__nick">${post.name}</div>
            <div class="detail-card__level">Lv.${post.id * 3 + 12} · 好评 98%</div>
          </div>
        </div>
        <div class="detail-card__stats">
          <div><div class="detail-card__stat-num">${post.id * 17 + 5}</div><div class="detail-card__stat-label">接单数</div></div>
          <div><div class="detail-card__stat-num">${post.id * 3 + 2}</div><div class="detail-card__stat-label">擅长游戏</div></div>
          <div><div class="detail-card__stat-num">★ 4.9</div><div class="detail-card__stat-label">综合评分</div></div>
        </div>
      </div>

      ${isPlay ? `
      <div class="detail-card">
        <div class="detail-card__price-row">
          <span class="detail-card__price-num">¥${post.price}</span>
          <span class="detail-card__price-unit">/ 局 起</span>
        </div>
        <div class="detail-card__price-note">价格随段位 / 模式浮动，最终以沟通为准。</div>
        <div class="detail-card__actions">
          <button class="btn btn--primary js-book" style="height:40px">立即预约</button>
          <button class="btn btn--ghost js-chat"   style="height:40px">私信聊聊</button>
        </div>
      </div>` : `
      <div class="detail-card">
        <div class="detail-card__price-row">
          <span class="detail-card__price-num" style="font-size:18px;color:var(--text-secondary);animation:none">免费组队</span>
        </div>
        <div class="detail-card__price-note">志趣相投，一起开黑。</div>
        <div class="detail-card__actions">
          <button class="btn btn--primary js-book" style="height:40px">加入队伍</button>
          <button class="btn btn--ghost js-chat"   style="height:40px">私信聊聊</button>
        </div>
      </div>`}

      <div class="detail-card">
        <h3 class="detail-section__title">用户评价（${post.id + 3}）</h3>
        <div class="review-list" style="margin-top:var(--sp-4)">
          ${[
            { name: '迷路的蘑菇', rating: 5, text: '人超好！本来菜得抠脚也不骂我，最后居然还赢了一局，体验拉满。' },
            { name: '不圆的团子', rating: 5, text: '耐心、心态稳，还教了我好几个技巧，下次还约！' },
            { name: '夜雨听蝉',   rating: 4, text: '声音好听节奏感强，就是这次时间有点赶没玩尽兴。' },
          ].map((r, i) => `
            <div class="review-item">
              <div class="review-item__head">
                ${avatarHTML(r.name, 'review-item__avatar')}
                <div>
                  <div class="review-item__name">${r.name}</div>
                  <div class="review-item__time">${i + 1} 天前</div>
                </div>
                <div class="review-item__rating">★ ${'★'.repeat(r.rating - 1)}</div>
              </div>
              <div class="review-item__text">${r.text}</div>
            </div>`).join('')}
        </div>
      </div>
    </aside>
  </div>
  `;

  // 预约 / 加入队伍 → 统一弹窗组件
  main.querySelectorAll('.js-book').forEach(b => b.addEventListener('click', () => {
    openModal({
      title: isPlay ? '确认预约这位陪玩？' : '申请加入这支队伍？',
      desc: `${post.name} · ${game.name} · ${post.mode}。${isPlay ? `参考价格 ¥${post.price}/局起，` : ''}确认后我们会向对方推送你的请求，对方会通过私信联系你。`,
      confirmText: isPlay ? '确认预约' : '发送申请',
      cancelText: '再想想',
    });
  }));
  main.querySelectorAll('.js-chat').forEach(b => b.addEventListener('click', () => {
    openModal({
      title: `私信 ${post.name}`,
      desc: '私信功能为课程演示占位：正式版会在这里打开聊天窗口，支持文字与语音邀约。',
      confirmText: '知道了',
      cancelText: '关闭',
    });
  }));
}

// ---- 通用弹窗组件：全站统一的遮罩 + 面板 + 按钮规范 ----
function openModal({ title, desc, confirmText = '确认', cancelText = '取消', onConfirm }) {
  const overlay = document.createElement('div');
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true" aria-label="${title}">
      <div class="modal__title">${title}</div>
      <p class="modal__desc">${desc}</p>
      <div class="modal__actions">
        <button class="btn btn--ghost" data-act="cancel">${cancelText}</button>
        <button class="btn btn--primary" data-act="confirm">${confirmText}</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  requestAnimationFrame(() => overlay.classList.add('is-open'));

  const onKey = (e) => { if (e.key === 'Escape') close(); };
  function close() {
    overlay.classList.remove('is-open');
    document.removeEventListener('keydown', onKey);
    setTimeout(() => overlay.remove(), 260);
  }
  document.addEventListener('keydown', onKey);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  overlay.querySelector('[data-act="cancel"]').addEventListener('click', close);
  overlay.querySelector('[data-act="confirm"]').addEventListener('click', () => {
    if (onConfirm) onConfirm();
    close();
  });
}

// ---- 发布帖子页 ----
function setupPublishPage() {
  const typeOpts = $$('.form-type-option');
  const tagBtns  = $$('.form-tag-btn');
  let formType = 'team';

  typeOpts.forEach(opt => {
    opt.addEventListener('click', () => {
      typeOpts.forEach(o => o.classList.remove('is-selected'));
      opt.classList.add('is-selected');
      formType = opt.dataset.type;
      // 切换显示/隐藏陪玩价格（带展开动画）
      const price = $('#priceField');
      if (price) price.classList.toggle('is-shown', formType === 'play');
    });
  });

  tagBtns.forEach(btn => {
    btn.addEventListener('click', () => btn.classList.toggle('is-selected'));
  });

  // 游戏选择
  const gameSelect = $('#gameSelect');
  if (gameSelect) {
    gameSelect.innerHTML = GAMES.map(g => `<option value="${g.id}">${g.name}</option>`).join('');
  }

  // 设备选择
  const devBtns = $$('.form-tag-group[data-group="device"] .form-tag-btn');
  devBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      devBtns.forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
    });
  });

  // 提交 → 统一弹窗组件
  const submitBtn = $('#submitBtn');
  if (submitBtn) {
    submitBtn.addEventListener('click', () => {
      openModal({
        title: '发布成功',
        desc: formType === 'play'
          ? '你的陪玩帖子已上线，感兴趣的搭子会通过私信联系你。记得保持友善，娱乐陪伴第一。'
          : '你的组队招募已上线，志同道合的队友很快就能看到你。祝你开黑愉快！',
        confirmText: '回到首页',
        cancelText: '继续编辑',
        onConfirm: () => { location.href = 'index.html'; },
      });
    });
  }
}

// ---- 收藏页 ----
function setupFavPage() {
  const tabs = $$('.fav-tab');
  const grid = $('#fav-grid');
  if (!grid) return;

  function show(type) {
    tabs.forEach(t => t.classList.remove('is-active'));
    tabs.find(t => t.dataset.type === type)?.classList.add('is-active');
    const list = POSTS.filter(p => favIds.has(p.id) && (type === 'all' ? true : p.type === type));
    if (!list.length) {
      grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:80px;color:var(--text-muted);">这里还没有收藏，去首页逛逛吧～</div>`;
      return;
    }
    renderGrid('#fav-grid', list);
  }
  tabs.forEach(t => t.addEventListener('click', () => show(t.dataset.type)));
  show('all');
}

// ---- 个人主页 ----
function setupProfilePage() {
  const tabs = $$('.profile-tab');
  const grid = $('#profile-grid');
  if (!grid) return;

  function show(type) {
    tabs.forEach(t => t.classList.remove('is-active'));
    tabs.find(t => t.dataset.tab === type)?.classList.add('is-active');
    // 自己发布的 = type === 'team' || 'play' → 分别展示
    const list = POSTS.filter(p => {
      if (type === 'all') return true;
      if (type === 'team') return p.type === 'team';
      if (type === 'play') return p.type === 'play';
      return favIds.has(p.id);
    });
    renderGrid('#profile-grid', list);
  }
  tabs.forEach(t => t.addEventListener('click', () => show(t.dataset.tab)));
  show('all');
}

// ---- 个人主页：游戏履历档案 ----
const DOSSIER_MILESTONES = [
  {
    date: '2022.03', game: '英雄联盟', title: '第一次五黑', subtitle: '固定小队，从这里开始',
    image: 'assets/milestone-moba.jpg',
    note: '第一次和固定队友打满整个晚上。最后一局虽然输了，但语音里没有人提前退场，那天之后我们有了自己的小队。',
  },
  {
    date: '2023.08', game: '无畏契约', title: '3 : 9 逆风翻盘', subtitle: '语音里没有一句放弃',
    image: 'assets/milestone-tactical.jpg',
    note: '上半场落后六分，大家没有互相埋怨。换边后一分一分追回来，最后一个残局赢了，才明白稳住心态有多重要。',
  },
  {
    date: '2025.01', game: '三角洲行动', title: '首次百万撤离', subtitle: '烽火地带 · 零号大坝',
    image: 'assets/milestone-extraction.jpg',
    note: '背包塞满以后连脚步都不敢放太重。队友一路帮我架枪，撤离倒计时结束的那一刻，比出大金还开心。',
  },
  {
    date: '2026.04', game: 'Steam 游戏', title: '双人成行通关', subtitle: '合作游戏纪念',
    image: 'assets/milestone-coop.jpg',
    note: '和最好的朋友断断续续玩了一个月。卡关时一起笑，结尾时一起沉默，这是今年最想收藏的一段游戏记忆。',
  },
];

const DOSSIER_ACHIEVEMENTS = [
  { state: 'collected', code: 'LOL—001', title: '峡谷夜行者', desc: '累计完成 100 场组队', game: '英雄联盟', year: '2022', color: '0, 212, 255' },
  { state: 'collected', code: 'VAL—010', title: '残局大师', desc: '完成 10 次残局逆转', game: '无畏契约', year: '2024', color: '168, 85, 247' },
  { state: 'collected', code: 'DF—006', title: '满载而归', desc: '单局物资价值突破 500,000', game: '三角洲行动', year: '2025', color: '245, 158, 11' },
  { state: 'collected', code: 'STM—012', title: '默契拍档', desc: '完成首款双人合作游戏', game: 'Steam 游戏', year: '2026', color: '34, 197, 94' },
  { state: 'collected', code: 'LOL—018', title: '可靠队友', desc: '获得 50 次队友点赞', game: '英雄联盟', year: '2024', color: '236, 72, 153' },
  { state: 'empty', code: 'SLOT—06', title: '空展位', desc: '为下一枚珍贵成就预留位置', game: '等待新故事', year: '——' },
  { state: 'empty', code: 'SLOT—07', title: '空展位', desc: '下一段回忆，等你来点亮', game: '等待新故事', year: '——' },
  { state: 'locked', code: 'VAL—021', title: '不败神话', desc: '连胜 10 场后解锁', game: '无畏契约', year: 'LOCKED' },
  { state: 'locked', code: 'DF—016', title: '绝密收藏家', desc: '收集 20 件红色品质物资', game: '三角洲行动', year: 'LOCKED' },
  { state: 'locked', code: 'STM—024', title: '白金巡礼', desc: '获得首个全成就徽章', game: 'Steam 游戏', year: 'LOCKED' },
  { state: 'locked', code: 'LOL—030', title: '传奇同行', desc: '与同一队友组队 500 场', game: '英雄联盟', year: 'LOCKED' },
  { state: 'locked', code: 'STM—031', title: '深夜电台', desc: '累计联机 1,000 小时', game: 'Steam 游戏', year: 'LOCKED' },
];

function setupGameDossier() {
  const root = $('#game-dossier');
  const timeline = $('#game-timeline-list');
  const cabinet = $('#achievement-grid');
  if (!root || !timeline || !cabinet) return;

  const toggle = $('#game-dossier-toggle', root);
  const toggleLabel = $('.game-dossier__toggle-label', toggle);
  const body = $('#game-dossier-body', root);
  const popover = $('#timeline-popover');
  const popoverContent = $('#timeline-popover-content');
  let activeButton = null;
  let hideTimer = null;

  timeline.innerHTML = DOSSIER_MILESTONES.map((milestone, index) => `
    <li class="game-timeline__item" style="--i:${index}">
      <button class="game-timeline__milestone" type="button" data-milestone="${index}"
        aria-expanded="false" aria-label="${milestone.date} ${milestone.game}：${milestone.title}，查看截图与个人备注">
        <span class="game-timeline__date">${milestone.date}</span>
        <span class="game-timeline__point" aria-hidden="true"></span>
        <span class="game-timeline__card">
          <strong>${milestone.title}</strong>
          <span class="game-timeline__game">${milestone.game}</span>
          <span class="game-timeline__event">${milestone.subtitle}</span>
          <span class="game-timeline__more">查看回忆 ↗</span>
        </span>
      </button>
    </li>`).join('');

  function achievementIcon(state) {
    if (state === 'collected') {
      return `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
        <path d="M24 3.5 40 12.5v23L24 44.5 8 35.5v-23Z"/>
        <path d="m24 13 3.2 6.5 7.2 1-5.2 5.1 1.2 7.1-6.4-3.4-6.4 3.4 1.2-7.1-5.2-5.1 7.2-1Z"/>
      </svg>`;
    }
    if (state === 'empty') {
      return `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <path d="M24 14v20M14 24h20"/>
        <rect x="6.5" y="6.5" width="35" height="35" rx="9" stroke-dasharray="3 4"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
      <rect x="12" y="21" width="24" height="19" rx="4"/>
      <path d="M17 21v-5a7 7 0 0 1 14 0v5M24 28v5"/>
    </svg>`;
  }

  const statusLabels = { collected: '已收集', empty: '空位', locked: '未解锁' };
  cabinet.innerHTML = DOSSIER_ACHIEVEMENTS.map((achievement, index) => `
    <article class="achievement-slot achievement-slot--${achievement.state}"
      style="--i:${index};--achievement-rgb:${achievement.color || '70, 85, 105'}"
      aria-label="${statusLabels[achievement.state]}：${achievement.title}">
      <div class="achievement-slot__top">
        <span class="achievement-slot__code">${achievement.code}</span>
        <span class="achievement-slot__status">${statusLabels[achievement.state]}</span>
      </div>
      <div class="achievement-slot__emblem">${achievementIcon(achievement.state)}</div>
      <h4 class="achievement-slot__title">${achievement.title}</h4>
      <p class="achievement-slot__desc">${achievement.desc}</p>
      <div class="achievement-slot__foot"><span>${achievement.game}</span><span>${achievement.year}</span></div>
    </article>`).join('');

  function clearHideTimer() {
    clearTimeout(hideTimer);
    hideTimer = null;
  }

  function hidePopover() {
    clearHideTimer();
    if (activeButton) {
      activeButton.setAttribute('aria-expanded', 'false');
      activeButton.removeAttribute('aria-describedby');
    }
    activeButton = null;
    popover.classList.remove('is-open');
    popover.setAttribute('aria-hidden', 'true');
  }

  function scheduleHidePopover() {
    clearHideTimer();
    hideTimer = setTimeout(hidePopover, 120);
  }

  function showPopover(button) {
    clearHideTimer();
    const milestone = DOSSIER_MILESTONES[Number(button.dataset.milestone)];
    if (!milestone) return;

    if (activeButton && activeButton !== button) {
      activeButton.setAttribute('aria-expanded', 'false');
      activeButton.removeAttribute('aria-describedby');
    }
    activeButton = button;
    button.setAttribute('aria-expanded', 'true');
    button.setAttribute('aria-describedby', 'timeline-popover');

    const archiveNo = String(Number(button.dataset.milestone) + 1).padStart(2, '0');
    popoverContent.innerHTML = `
      <div class="timeline-popover__media">
        <img src="${milestone.image}" alt="${milestone.game}里程碑示意图：${milestone.title}">
        <span class="timeline-popover__archive">MEMORY ARCHIVE / ${archiveNo}</span>
      </div>
      <div class="timeline-popover__body">
        <div class="timeline-popover__top">
          <span class="timeline-popover__game">${milestone.game}</span>
          <time class="timeline-popover__date">${milestone.date}</time>
        </div>
        <h4>${milestone.title}</h4>
        <div class="timeline-popover__note"><span>个人备注 / PLAYER'S NOTE</span><p>${milestone.note}</p></div>
      </div>`;

    popover.classList.remove('is-below');
    popover.style.left = '0px';
    popover.style.top = '0px';
    const anchor = $('.game-timeline__point', button).getBoundingClientRect();
    const popoverWidth = popover.offsetWidth;
    const popoverHeight = popover.offsetHeight;
    const margin = 12;
    const gap = 14;
    const centerX = anchor.left + anchor.width / 2;
    const left = Math.min(
      window.innerWidth - popoverWidth - margin,
      Math.max(margin, centerX - popoverWidth / 2)
    );
    const below = anchor.top - popoverHeight - gap < margin;
    const preferredTop = below ? anchor.bottom + gap : anchor.top - popoverHeight - gap;
    const top = Math.min(
      window.innerHeight - popoverHeight - margin,
      Math.max(margin, preferredTop)
    );
    const arrowX = Math.min(popoverWidth - 20, Math.max(20, centerX - left));

    popover.style.left = `${left}px`;
    popover.style.top = `${top}px`;
    popover.style.setProperty('--arrow-x', `${arrowX}px`);
    popover.classList.toggle('is-below', below);
    popover.classList.add('is-open');
    popover.setAttribute('aria-hidden', 'false');
  }

  $$('.game-timeline__milestone', timeline).forEach(button => {
    button.addEventListener('mouseenter', () => showPopover(button));
    button.addEventListener('mouseleave', scheduleHidePopover);
    button.addEventListener('focus', () => showPopover(button));
    button.addEventListener('blur', scheduleHidePopover);
    button.addEventListener('click', () => showPopover(button));
  });
  popover.addEventListener('mouseenter', clearHideTimer);
  popover.addEventListener('mouseleave', scheduleHidePopover);
  document.addEventListener('click', event => {
    if (!event.target.closest('.game-timeline__milestone') && !popover.contains(event.target)) hidePopover();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') hidePopover();
  });
  window.addEventListener('resize', hidePopover, { passive: true });
  window.addEventListener('scroll', hidePopover, true);

  function setOpen(open) {
    root.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggleLabel.textContent = open ? '收起档案' : '展开档案';
    body.setAttribute('aria-hidden', String(!open));
    body.toggleAttribute('inert', !open);
    if (!open) hidePopover();
  }
  toggle.addEventListener('click', () => setOpen(!root.classList.contains('is-open')));

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        root.classList.add('is-visible');
        observer.disconnect();
      }
    }, { threshold: 0.04 });
    observer.observe(root);
  } else {
    root.classList.add('is-visible');
  }
  setOpen(true);
}

// ---- Hero 右侧速配面板：取今晚在线的 3 条帖子 ----
function renderHeroPanel() {
  const list = $('#hero-panel-list');
  if (!list) return;
  const picked = POSTS.filter(p => p.slot === 'night').slice(0, 3);
  list.innerHTML = picked.map(p => {
    const game = findGame(p.game) || {};
    const a = avatarFor(p.name);
    const isPlay = p.type === 'play';
    return `
    <a class="hero__panel-item" href="detail.html?id=${p.id}">
      <span class="hero__panel-avatar" style="--h:${a.hue}">${avatarImage(p.name)}</span>
      <span>
        <span class="hero__panel-name">${p.name}</span>
        <div class="hero__panel-meta">${game.name || ''} · ${p.time}</div>
      </span>
      <span class="hero__panel-tag ${isPlay ? 'hero__panel-tag--play' : 'hero__panel-tag--team'}">${isPlay ? '陪玩' : '组队'}</span>
    </a>`;
  }).join('');
}

// ---- 首页多版式内容：近期日程 + 活跃搭子焦点卡 ----
function renderHomeShowcases() {
  const schedule = $('#schedule-grid');
  if (schedule) {
    const slotLabels = { night: '今晚在线', weekend: '周末在线', week: '固定时段', anytime: '随缘在线' };
    schedule.innerHTML = POSTS.slice(0, 3).map(p => {
      const game = findGame(p.game) || {};
      const a = avatarFor(p.name);
      const isPlay = p.type === 'play';
      return `
      <a class="schedule-card" href="detail.html?id=${p.id}" style="--h:${a.hue}">
        <div class="schedule-card__visual">
          <div class="schedule-card__visual-top">
            <span class="schedule-card__pill">${slotLabels[p.slot]}</span>
            <span class="schedule-card__pill">${isPlay ? '娱乐陪玩' : '队友招募'}</span>
          </div>
          <div class="schedule-card__lineup" aria-hidden="true">
            <span class="schedule-card__avatar">${avatarImage(p.name)}</span>
            <span class="schedule-card__plus">+</span>
            <span class="schedule-card__game-symbol">${gameImage(game)}</span>
          </div>
        </div>
        <div class="schedule-card__body">
          <div class="schedule-card__title">${game.name} · ${p.mode}</div>
          <div class="schedule-card__meta">
            <span>${p.time}</span>
            <span>${p.device === 'pc' ? 'PC / 主机' : '手游'}</span>
          </div>
          <div class="schedule-card__foot">
            <span class="schedule-card__person">
              <span class="schedule-card__person-avatar">${avatarImage(p.name)}</span>
              <span>${p.name}</span>
            </span>
            <span class="schedule-card__link">查看详情 →</span>
          </div>
        </div>
      </a>`;
    }).join('');
  }

  const track = $('#spotlight-track');
  if (!track) return;
  const picked = [4, 6, 5].map(findPost).filter(Boolean);
  track.innerHTML = picked.map(p => {
    const game = findGame(p.game) || {};
    const a = avatarFor(p.name);
    const isPlay = p.type === 'play';
    return `
    <a class="spotlight-card" href="detail.html?id=${p.id}" style="--h:${a.hue}">
      <div class="spotlight-card__top">
        <span class="spotlight-card__type ${isPlay ? 'spotlight-card__type--play' : ''}">${isPlay ? '娱乐陪玩' : '组队招募'}</span>
        <span>${p.time}</span>
      </div>
      <div class="spotlight-card__art" aria-hidden="true">
        <span class="spotlight-card__game-mark">${gameImage(game)}</span>
      </div>
      <div class="spotlight-card__content">
        <div class="spotlight-card__profile">
          <span class="spotlight-card__avatar">${avatarImage(p.name)}</span>
          <span>
            <span class="spotlight-card__name">${p.name}</span>
            <span class="spotlight-card__sub">好评 98% · ${p.device === 'pc' ? 'PC / 主机' : '手游'}</span>
          </span>
        </div>
        <h3>${game.name} · ${p.mode}</h3>
        <p>${p.intro}</p>
      </div>
      <span class="spotlight-card__cta" aria-hidden="true">→</span>
    </a>`;
  }).join('');

  $$('[data-spotlight-dir]').forEach(btn => {
    btn.addEventListener('click', () => {
      const direction = Number(btn.dataset.spotlightDir);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      track.scrollBy({
        left: Math.max(track.clientWidth * 0.72, 320) * direction,
        behavior: reduce ? 'auto' : 'smooth',
      });
    });
  });
}

/* ---- Hero Canvas：克制的粒子连线背景 --------------------
   独立模块，可嵌入任意容器：
   用法 <canvas class="hero__canvas" id="hero-canvas"></canvas>
   然后 initHeroCanvas(document.getElementById('hero-canvas'))。
   低透明度、慢速漂移；尊重 prefers-reduced-motion（静态一帧）。
--------------------------------------------------------- */
function initHeroCanvas(canvas) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DOTS = 36;            // 粒子数量：宁少勿多
  const LINK_DIST = 120;      // 连线距离
  let w = 0, h = 0, dots = [], raf = null;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width; h = rect.height;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function seed() {
    dots = Array.from({ length: DOTS }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.18,   // 慢速
      vy: (Math.random() - 0.5) * 0.18,
      r: 1 + Math.random() * 0.8,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    // 细连线：越近越清晰，透明度上限 0.07
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].x - dots[j].x;
        const dy = dots[i].y - dots[j].y;
        const d = Math.hypot(dx, dy);
        if (d < LINK_DIST) {
          ctx.strokeStyle = `rgba(0, 212, 255, ${(1 - d / LINK_DIST) * 0.07})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(dots[i].x, dots[i].y);
          ctx.lineTo(dots[j].x, dots[j].y);
          ctx.stroke();
        }
      }
    }
    // 粒子点：低亮灰蓝，不发光
    dots.forEach(p => {
      ctx.fillStyle = 'rgba(150, 190, 220, 0.28)';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function tick() {
    dots.forEach(p => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
      if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
    });
    draw();
    raf = requestAnimationFrame(tick);
  }

  resize();
  seed();
  if (reduce) { draw(); return; }   // 减弱动态偏好：只画静态一帧
  tick();
  window.addEventListener('resize', () => {
    cancelAnimationFrame(raf);
    resize(); seed(); tick();
  }, { passive: true });
}

// ---- 首页边框流光：跟随鼠标所在卡片与按钮 ----
function setupHomePointerGlow() {
  if (!document.body.classList.contains('home-page')) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const selector = '.glass-frame, .game-chip, .schedule-card, .spotlight-card, .post-card, .home-section__action, .home-section__arrow, .hero__cta .btn--ghost, .nav__toggle-btn';
  let current = null;
  let pointer = null;
  let raf = 0;

  function deactivate() {
    if (current) current.classList.remove('is-flow-active');
    current = null;
  }

  function reset() {
    pointer = null;
    cancelAnimationFrame(raf);
    raf = 0;
    deactivate();
  }

  function render() {
    raf = 0;
    const next = pointer?.target?.closest?.(selector) || null;
    if (next !== current) {
      deactivate();
      current = next;
      if (current) current.classList.add('flow-glow', 'is-flow-active');
    }
    if (!current || !pointer) return;

    const rect = current.getBoundingClientRect();
    current.style.setProperty('--flow-x', `${pointer.x - rect.left}px`);
    current.style.setProperty('--flow-y', `${pointer.y - rect.top}px`);
  }

  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    pointer = { x: event.clientX, y: event.clientY, target: event.target };
    if (!raf) raf = requestAnimationFrame(render);
  }, { passive: true });
  document.documentElement.addEventListener('mouseleave', reset);
}

// ---- 磁吸按钮：鼠标靠近时跟随，离开后回弹 ----
function setupMagneticButton(button) {
  if (!button) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const range = 110;
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  let bounds = null;
  let pointer = { x: 0, y: 0 };
  let raf = 0;
  let active = false;

  function reset() {
    active = false;
    bounds = null;
    button.classList.remove('is-magnetic');
    button.style.transform = '';
  }

  function render() {
    raf = 0;
    if (!active) bounds = button.getBoundingClientRect();
    if (!bounds) return;

    const closestX = clamp(pointer.x, bounds.left, bounds.right);
    const closestY = clamp(pointer.y, bounds.top, bounds.bottom);
    const distance = Math.hypot(pointer.x - closestX, pointer.y - closestY);
    if (distance > range) {
      if (active) reset();
      return;
    }

    if (!active) {
      active = true;
      button.classList.add('is-magnetic');
    }
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    const strength = distance === 0 ? 1 : 1 - distance / range;
    const x = clamp((pointer.x - centerX) * 0.32 * strength, -30, 30);
    const y = clamp((pointer.y - centerY) * 0.4 * strength, -20, 20);
    button.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    button.style.setProperty('--glow-x', `${pointer.x - bounds.left - x}px`);
    button.style.setProperty('--glow-y', `${pointer.y - bounds.top - y}px`);
  }

  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    pointer = { x: event.clientX, y: event.clientY };
    if (!raf) raf = requestAnimationFrame(render);
  }, { passive: true });
  window.addEventListener('scroll', reset, { passive: true });
  window.addEventListener('resize', reset, { passive: true });
  window.addEventListener('blur', reset);
  document.documentElement.addEventListener('mouseleave', reset);
}

// ---- 启动：按页面初始化 ----
document.addEventListener('DOMContentLoaded', () => {
  const path = location.pathname.split('/').pop() || 'index.html';

  // 导航 active 态
  $$('.nav__link').forEach(a => {
    const p = a.getAttribute('href');
    if (p && path.includes(p.replace('.html',''))) a.classList.add('is-active');
  });

  // 通用：首页初始化 + 首页卡片渲染 + 热门游戏快捷栏 + Hero 面板与 Canvas
  const homeGrid = $('#home-grid');
  if (homeGrid) {
    applyHomeFilter();
    setupHomeToggle();
    setupGameStrip();
    renderHeroPanel();
    renderHomeShowcases();
    initHeroCanvas(document.getElementById('hero-canvas'));
  }

  // 筛选页
  if ($('#filter-results')) setupFilterPage();

  // 详情页
  if ($('#detail-main')) setupDetailPage();

  // 发布页
  if ($('.form-card')) setupPublishPage();

  // 收藏页
  if ($('#fav-grid')) setupFavPage();

  // 个人主页
  if ($('#profile-grid')) {
    setupProfilePage();
    setupGameDossier();
  }

  // 首页流光、磁吸按钮与滚动动效
  setupHomePointerGlow();
  $$('[data-magnetic]').forEach(setupMagneticButton);
  initMotion();

  // 首屏标语轮播（左右箭头 + 圆点 + 自动切换）
  setupHeroHeadline();
});

// ---- 动效：滚动入场 / 数字滚动 / 导航滚动态 / Hero 光斑跟随 ----
function initMotion() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.body.classList.add('motion-ready');
  if (reduce) return;

  // 1. 滚动进入视口时渐显
  const targets = $$('.section-head, .detail-section, .form-section, .profile-hero, .profile-tabs, .sidebar, .fav-head, .game-strip, .detail-side-col > .detail-card');
  targets.forEach((el, i) => {
    el.setAttribute('data-reveal', '');
    el.style.setProperty('--rd', (i % 4) * 70 + 'ms');
  });

  const revealNow = (el) => el.classList.add('is-in');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          revealNow(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px -4% 0px' });

    targets.forEach((el) => {
      const box = el.getBoundingClientRect();
      // 首屏已可见的直接展示，其余交给滚动观察
      if (box.top < window.innerHeight * 0.9 && box.bottom > 0) revealNow(el);
      else io.observe(el);
    });
  } else {
    targets.forEach(revealNow);
  }

  // 2. 首页统计数字滚动
  $$('.hero__stat-num').forEach((el) => {
    const raw = el.textContent.trim();
    const target = parseFloat(raw.replace(/,/g, ''));
    if (Number.isNaN(target)) return;
    const decimals = raw.includes('.') ? 1 : 0;
    const format = (v) => decimals ? v.toFixed(1) : Math.round(v).toLocaleString('en-US');
    const duration = 1400;
    const start = performance.now();
    el.textContent = format(0);
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = format(target * eased);
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  // 3. 导航滚动态
  const nav = $('.nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
}

// ---- 首屏标语轮播（纯 CSS，零外部依赖）----
function setupHeroHeadline() {
  const lines = $$('.hero__headline');
  const dots = $$('.hero__dot');
  if (!lines.length) return;
  let idx = lines.findIndex(l => l.classList.contains('is-visible'));
  if (idx < 0) idx = 0;
  const total = lines.length;
  let timer = null;

  function go(next) {
    idx = ((next % total) + total) % total;
    lines.forEach((l, i) => l.classList.toggle('is-visible', i === idx));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));
    restartAuto();
  }
  function next() { go(idx + 1); }
  function prev() { go(idx - 1); }

  function restartAuto() {
    if (timer) clearInterval(timer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(next, 4200);
  }

  $('#hero-next')?.addEventListener('click', next);
  $('#hero-prev')?.addEventListener('click', prev);
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));

  restartAuto();
  // 鼠标悬停时暂停自动切换
  const layout = $('.hero__layout');
  if (layout) {
    layout.addEventListener('mouseenter', () => timer && clearInterval(timer));
    layout.addEventListener('mouseleave', restartAuto);
  }
}
