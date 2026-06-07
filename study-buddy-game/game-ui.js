/**
 * 虚拟宠物养成游戏 - UI层
 * 纯原生DOM操作，配合GameEngine使用
 * 所有注释使用中文
 */

// ============================================================
// CSS样式定义
// ============================================================

const GAME_CSS = `
  /* CSS变量 */
  :root {
    --primary: #FF6B6B;
    --secondary: #4ECDC4;
    --accent: #FFE66D;
    --mint: #A8E6CF;
    --bg: #FFF5F5;
    --card-bg: #FFFFFF;
    --text: #2D3436;
    --text-light: #636E72;
    --border: #F0E0E0;
    --shadow: 0 4px 15px rgba(255,107,107,0.15);
    --shadow-hover: 0 8px 25px rgba(255,107,107,0.25);
    --radius: 16px;
    --radius-sm: 10px;
    --nav-height: 60px;
    --danger: #FF6B6B;
    --success: #00B894;
    --warning: #FDCB6E;
    --info: #74B9FF;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif;
    background: var(--bg);
    color: var(--text);
    overflow-x: hidden;
    -webkit-tap-highlight-color: transparent;
  }

  /* 游戏容器 */
  #game-container {
    max-width: 480px;
    margin: 0 auto;
    min-height: 100vh;
    position: relative;
    padding-bottom: calc(var(--nav-height) + 20px);
  }

  /* 页面 */
  .game-page {
    display: none;
    padding: 16px;
    animation: fadeIn 0.3s ease;
  }
  .game-page.active { display: block; }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* 卡片 */
  .card {
    background: var(--card-bg);
    border-radius: var(--radius);
    padding: 16px;
    margin-bottom: 12px;
    box-shadow: var(--shadow);
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .card:hover { transform: translateY(-2px); box-shadow: var(--shadow-hover); }

  /* 按钮 */
  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 10px 20px;
    border: none;
    border-radius: var(--radius-sm);
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    user-select: none;
    -webkit-user-select: none;
  }
  .btn:active { transform: scale(0.95); }
  .btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

  .btn-primary { background: var(--primary); color: #fff; }
  .btn-primary:hover:not(:disabled) { background: #ff5252; }
  .btn-secondary { background: var(--secondary); color: #fff; }
  .btn-secondary:hover:not(:disabled) { background: #3dbdb5; }
  .btn-accent { background: var(--accent); color: var(--text); }
  .btn-accent:hover:not(:disabled) { background: #ffd93d; }
  .btn-outline { background: transparent; border: 2px solid var(--primary); color: var(--primary); }
  .btn-outline:hover:not(:disabled) { background: var(--primary); color: #fff; }
  .btn-danger { background: #e74c3c; color: #fff; }
  .btn-danger:hover:not(:disabled) { background: #c0392b; }
  .btn-small { padding: 6px 12px; font-size: 12px; }
  .btn-block { width: 100%; }

  /* 进度条 */
  .progress-bar {
    width: 100%;
    height: 12px;
    background: #f0f0f0;
    border-radius: 6px;
    overflow: hidden;
    position: relative;
  }
  .progress-fill {
    height: 100%;
    border-radius: 6px;
    transition: width 0.5s ease;
    position: relative;
  }
  .progress-fill::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0; bottom: 0;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
    animation: shimmer 2s infinite;
  }
  @keyframes shimmer {
    0% { transform: translateX(-100%); }
    100% { transform: translateX(100%); }
  }

  .progress-hunger .progress-fill { background: linear-gradient(90deg, #FF6B6B, #ee5a24); }
  .progress-happiness .progress-fill { background: linear-gradient(90deg, #FFE66D, #f9ca24); }
  .progress-energy .progress-fill { background: linear-gradient(90deg, #74B9FF, #0984e3); }
  .progress-health .progress-fill { background: linear-gradient(90deg, #A8E6CF, #00B894); }
  .progress-exp .progress-fill { background: linear-gradient(90deg, #a29bfe, #6c5ce7); }

  /* 状态条低值闪烁 */
  .status-low { animation: pulse-warning 1s infinite; }
  @keyframes pulse-warning {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  /* 宠物呼吸动画 */
  .pet-emoji {
    font-size: 80px;
    display: block;
    animation: pet-breathe 3s ease-in-out infinite;
    cursor: default;
  }
  @keyframes pet-breathe {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.08); }
  }

  /* 玩家信息栏 */
  .player-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: linear-gradient(135deg, var(--primary), #ee5a6f);
    border-radius: var(--radius);
    color: #fff;
    margin-bottom: 16px;
  }
  .player-bar .level-badge {
    background: rgba(255,255,255,0.25);
    padding: 4px 12px;
    border-radius: 20px;
    font-weight: 700;
  }
  .player-bar .currencies {
    display: flex;
    gap: 16px;
    font-weight: 600;
  }

  /* 宠物展示区 */
  .pet-display {
    text-align: center;
    padding: 24px 16px;
  }
  .pet-display .pet-name {
    font-size: 20px;
    font-weight: 700;
    margin-top: 8px;
  }
  .pet-display .pet-info {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-top: 4px;
    font-size: 13px;
    color: var(--text-light);
  }
  .pet-display .pet-mood {
    margin-top: 8px;
    font-size: 14px;
    color: var(--text-light);
  }

  /* 状态面板 */
  .status-panel { display: flex; flex-direction: column; gap: 10px; }
  .status-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .status-row .status-icon { font-size: 18px; width: 24px; text-align: center; }
  .status-row .status-bar { flex: 1; }
  .status-row .status-value { font-size: 12px; font-weight: 600; width: 36px; text-align: right; }

  /* 互动按钮网格 */
  .action-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  .action-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 14px 8px;
    background: var(--card-bg);
    border: 2px solid var(--border);
    border-radius: var(--radius-sm);
    cursor: pointer;
    transition: all 0.2s;
    font-size: 13px;
  }
  .action-btn:hover { border-color: var(--primary); background: #FFF0F0; }
  .action-btn:active { transform: scale(0.95); }
  .action-btn:disabled { opacity: 0.4; cursor: not-allowed; }
  .action-btn .action-icon { font-size: 24px; }
  .action-btn .action-label { font-weight: 600; }
  .action-btn .action-info { font-size: 11px; color: var(--text-light); }

  /* 底部导航栏 */
  .bottom-nav {
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 100%;
    max-width: 480px;
    height: var(--nav-height);
    background: var(--card-bg);
    border-top: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-around;
    z-index: 100;
    box-shadow: 0 -2px 10px rgba(0,0,0,0.08);
  }
  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
    padding: 6px 10px;
    cursor: pointer;
    font-size: 10px;
    color: var(--text-light);
    transition: color 0.2s;
    border: none;
    background: none;
    -webkit-tap-highlight-color: transparent;
  }
  .nav-item .nav-icon { font-size: 22px; }
  .nav-item.active { color: var(--primary); font-weight: 700; }

  /* Toast提示 */
  .toast-container {
    position: fixed;
    top: 16px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 9999;
    display: flex;
    flex-direction: column;
    gap: 8px;
    pointer-events: none;
    max-width: 460px;
    width: 90%;
  }
  .toast {
    padding: 12px 20px;
    border-radius: var(--radius-sm);
    color: #fff;
    font-size: 14px;
    font-weight: 500;
    animation: toastIn 0.3s ease, toastOut 0.3s ease 2.7s forwards;
    pointer-events: auto;
    text-align: center;
    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
  }
  .toast-success { background: var(--success); }
  .toast-error { background: var(--danger); }
  .toast-info { background: var(--info); }
  .toast-warning { background: #e17055; }

  @keyframes toastIn {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes toastOut {
    from { opacity: 1; }
    to { opacity: 0; transform: translateY(-20px); }
  }

  /* 模态框 */
  .modal-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    animation: fadeIn 0.2s ease;
    padding: 20px;
  }
  .modal {
    background: var(--card-bg);
    border-radius: var(--radius);
    padding: 24px;
    max-width: 400px;
    width: 100%;
    max-height: 80vh;
    overflow-y: auto;
    animation: modalIn 0.3s ease;
  }
  @keyframes modalIn {
    from { opacity: 0; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1); }
  }
  .modal-title {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 12px;
    text-align: center;
  }
  .modal-content { margin-bottom: 20px; font-size: 14px; line-height: 1.6; }
  .modal-buttons {
    display: flex;
    gap: 10px;
    justify-content: center;
  }

  /* 标签切换 */
  .tab-bar {
    display: flex;
    gap: 0;
    background: #f5f5f5;
    border-radius: var(--radius-sm);
    padding: 3px;
    margin-bottom: 16px;
  }
  .tab-item {
    flex: 1;
    padding: 8px 12px;
    text-align: center;
    font-size: 13px;
    font-weight: 600;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
    border: none;
    background: transparent;
    color: var(--text-light);
  }
  .tab-item.active {
    background: var(--card-bg);
    color: var(--primary);
    box-shadow: 0 2px 6px rgba(0,0,0,0.08);
  }

  /* 网格布局 */
  .grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }

  /* 商品卡片 */
  .shop-item {
    background: var(--card-bg);
    border: 2px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 12px;
    text-align: center;
    transition: all 0.2s;
  }
  .shop-item:hover { border-color: var(--secondary); }
  .shop-item .item-icon { font-size: 32px; }
  .shop-item .item-name { font-size: 13px; font-weight: 600; margin: 4px 0; }
  .shop-item .item-desc { font-size: 11px; color: var(--text-light); margin-bottom: 8px; }
  .shop-item .item-price { font-size: 12px; font-weight: 600; margin-bottom: 6px; }
  .shop-item .item-count { font-size: 11px; color: var(--text-light); margin-bottom: 4px; }

  /* 成就卡片 */
  .achievement-card {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px;
    border-radius: var(--radius-sm);
    margin-bottom: 8px;
    border: 1px solid var(--border);
    transition: all 0.2s;
  }
  .achievement-card.unlocked {
    background: linear-gradient(135deg, #FFF9E6, #FFF0F0);
    border-color: var(--accent);
  }
  .achievement-card.locked {
    background: #f5f5f5;
    opacity: 0.7;
  }
  .achievement-card .ach-icon { font-size: 28px; }
  .achievement-card .ach-info { flex: 1; }
  .achievement-card .ach-name { font-size: 14px; font-weight: 600; }
  .achievement-card .ach-desc { font-size: 12px; color: var(--text-light); }
  .achievement-card .ach-reward { font-size: 11px; color: var(--secondary); margin-top: 2px; }

  /* 对战界面 */
  .battle-arena {
    background: linear-gradient(180deg, #2d3436, #636e72);
    border-radius: var(--radius);
    padding: 16px;
    color: #fff;
    margin-bottom: 12px;
  }
  .battle-pet {
    text-align: center;
    padding: 12px;
  }
  .battle-pet .battle-emoji { font-size: 48px; }
  .battle-pet .battle-name { font-size: 14px; font-weight: 600; margin-top: 4px; }
  .battle-hp-bar {
    width: 100%;
    height: 10px;
    background: rgba(255,255,255,0.2);
    border-radius: 5px;
    overflow: hidden;
    margin-top: 6px;
  }
  .battle-hp-fill {
    height: 100%;
    background: linear-gradient(90deg, #00B894, #55efc4);
    border-radius: 5px;
    transition: width 0.5s ease;
  }
  .battle-hp-fill.low { background: linear-gradient(90deg, #e74c3c, #ff7675); }
  .battle-log {
    background: rgba(0,0,0,0.3);
    border-radius: 8px;
    padding: 10px;
    max-height: 120px;
    overflow-y: auto;
    margin: 12px 0;
    font-size: 12px;
    line-height: 1.6;
  }
  .battle-log .log-entry { margin-bottom: 4px; }
  .battle-log .log-player { color: #74B9FF; }
  .battle-log .log-enemy { color: #FF6B6B; }
  .battle-log .log-system { color: #FFE66D; }

  .battle-actions {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }
  .battle-action-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 10px 6px;
    background: rgba(255,255,255,0.1);
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 8px;
    color: #fff;
    cursor: pointer;
    font-size: 11px;
    transition: all 0.2s;
  }
  .battle-action-btn:hover { background: rgba(255,255,255,0.2); }
  .battle-action-btn:active { transform: scale(0.95); }
  .battle-action-btn:disabled { opacity: 0.4; cursor: not-allowed; }
  .battle-action-btn .ba-icon { font-size: 20px; }

  /* 技能面板 */
  .skill-panel {
    display: none;
    margin-top: 10px;
  }
  .skill-panel.active { display: block; }
  .skill-btn {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 10px 14px;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.15);
    border-radius: 8px;
    color: #fff;
    cursor: pointer;
    margin-bottom: 6px;
    font-size: 13px;
    transition: all 0.2s;
  }
  .skill-btn:hover { background: rgba(255,255,255,0.15); }
  .skill-btn:disabled { opacity: 0.4; cursor: not-allowed; }
  .skill-btn .skill-icon { font-size: 20px; }
  .skill-btn .skill-info { flex: 1; text-align: left; }
  .skill-btn .skill-name { font-weight: 600; }
  .skill-btn .skill-desc { font-size: 11px; opacity: 0.7; }

  /* 学习任务页面 */
  .study-stats {
    display: flex;
    justify-content: space-around;
    text-align: center;
    padding: 16px;
    background: linear-gradient(135deg, var(--secondary), #45b7aa);
    border-radius: var(--radius);
    color: #fff;
    margin-bottom: 16px;
  }
  .study-stats .stat-num { font-size: 24px; font-weight: 700; }
  .study-stats .stat-label { font-size: 12px; opacity: 0.85; }

  .subject-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
    padding: 14px 8px;
    background: var(--card-bg);
    border: 2px solid var(--border);
    border-radius: var(--radius-sm);
    cursor: pointer;
    transition: all 0.2s;
    font-size: 13px;
  }
  .subject-btn:hover { border-color: var(--secondary); }
  .subject-btn.selected { border-color: var(--secondary); background: #E8F8F5; }
  .subject-btn .subj-icon { font-size: 28px; }
  .subject-btn .subj-name { font-weight: 600; }

  .duration-card {
    padding: 12px;
    background: var(--card-bg);
    border: 2px solid var(--border);
    border-radius: var(--radius-sm);
    cursor: pointer;
    text-align: center;
    transition: all 0.2s;
  }
  .duration-card:hover { border-color: var(--accent); }
  .duration-card.selected { border-color: var(--accent); background: #FFF9E6; }
  .duration-card .dur-icon { font-size: 24px; }
  .duration-card .dur-name { font-size: 13px; font-weight: 600; margin-top: 4px; }
  .duration-card .dur-detail { font-size: 11px; color: var(--text-light); margin-top: 2px; }

  /* 当前任务区 */
  .active-task-panel {
    background: linear-gradient(135deg, #667eea, #764ba2);
    border-radius: var(--radius);
    padding: 20px;
    color: #fff;
    text-align: center;
  }
  .active-task-panel .task-timer {
    font-size: 48px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    margin: 12px 0;
  }
  .active-task-panel .task-subject { font-size: 16px; margin-bottom: 4px; }
  .active-task-panel .task-progress-bar {
    width: 100%;
    height: 8px;
    background: rgba(255,255,255,0.2);
    border-radius: 4px;
    overflow: hidden;
    margin: 12px 0;
  }
  .active-task-panel .task-progress-fill {
    height: 100%;
    background: var(--accent);
    border-radius: 4px;
    transition: width 1s linear;
  }
  .active-task-panel .task-pet { font-size: 40px; margin-top: 8px; animation: pet-breathe 2s ease-in-out infinite; }

  /* 学科分布条形图 */
  .subject-bar-chart { display: flex; flex-direction: column; gap: 8px; }
  .subject-bar-row {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
  }
  .subject-bar-row .bar-label { width: 50px; text-align: right; font-weight: 600; }
  .subject-bar-row .bar-track {
    flex: 1;
    height: 16px;
    background: #f0f0f0;
    border-radius: 8px;
    overflow: hidden;
  }
  .subject-bar-row .bar-fill {
    height: 100%;
    border-radius: 8px;
    transition: width 0.5s ease;
    min-width: 2px;
  }
  .subject-bar-row .bar-value { width: 40px; font-weight: 600; }

  /* 签到面板 */
  .checkin-grid {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 6px;
    margin: 12px 0;
  }
  .checkin-day {
    text-align: center;
    padding: 8px 4px;
    border-radius: 8px;
    font-size: 11px;
    background: #f5f5f5;
  }
  .checkin-day .day-num { font-weight: 700; font-size: 14px; }
  .checkin-day .day-reward { font-size: 10px; color: var(--text-light); margin-top: 2px; }
  .checkin-day.checked { background: var(--mint); color: var(--text); }
  .checkin-day.today { border: 2px solid var(--primary); }

  /* 每日任务 */
  .daily-task-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    border-bottom: 1px solid var(--border);
    font-size: 13px;
  }
  .daily-task-item:last-child { border-bottom: none; }
  .daily-task-item .dt-check {
    width: 22px; height: 22px;
    border-radius: 50%;
    border: 2px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    flex-shrink: 0;
  }
  .daily-task-item .dt-check.done { background: var(--success); color: #fff; border-color: var(--success); }
  .daily-task-item .dt-info { flex: 1; }
  .daily-task-item .dt-name { font-weight: 600; }
  .daily-task-item .dt-desc { font-size: 11px; color: var(--text-light); }

  /* 新游戏页面 */
  .newgame-title {
    font-size: 36px;
    font-weight: 900;
    text-align: center;
    margin: 40px 0 8px;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .newgame-subtitle {
    text-align: center;
    font-size: 14px;
    color: var(--text-light);
    margin-bottom: 32px;
  }
  .pet-select-card {
    background: var(--card-bg);
    border: 3px solid var(--border);
    border-radius: var(--radius);
    padding: 20px 16px;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s;
  }
  .pet-select-card:hover { border-color: var(--secondary); }
  .pet-select-card.selected { border-color: var(--primary); background: #FFF0F0; box-shadow: 0 0 20px rgba(255,107,107,0.2); }
  .pet-select-card .ps-emoji { font-size: 56px; }
  .pet-select-card .ps-name { font-size: 18px; font-weight: 700; margin-top: 8px; }
  .pet-select-card .ps-trait { font-size: 12px; color: var(--text-light); margin-top: 4px; }
  .pet-select-card .ps-desc { font-size: 12px; color: var(--secondary); margin-top: 4px; font-weight: 600; }
  .pet-select-card .ps-skill { font-size: 11px; color: var(--text-light); margin-top: 6px; padding: 4px 8px; background: #f5f5f5; border-radius: 4px; display: inline-block; }

  .name-input {
    width: 100%;
    padding: 12px 16px;
    border: 2px solid var(--border);
    border-radius: var(--radius-sm);
    font-size: 16px;
    outline: none;
    transition: border-color 0.2s;
    text-align: center;
    margin: 16px 0;
  }
  .name-input:focus { border-color: var(--primary); }

  /* 背包道具 */
  .inventory-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    border-bottom: 1px solid var(--border);
  }
  .inventory-item:last-child { border-bottom: none; }
  .inventory-item .inv-icon { font-size: 24px; }
  .inventory-item .inv-info { flex: 1; }
  .inventory-item .inv-name { font-size: 13px; font-weight: 600; }
  .inventory-item .inv-desc { font-size: 11px; color: var(--text-light); }
  .inventory-item .inv-count { font-size: 12px; color: var(--text-light); }

  /* 稀有度标签 */
  .rarity-tag {
    display: inline-block;
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 11px;
    font-weight: 600;
    color: #fff;
  }
  .rarity-common { background: #AAA; }
  .rarity-rare { background: #5555FF; }
  .rarity-epic { background: #AA00FF; }
  .rarity-legendary { background: linear-gradient(135deg, #FF8C00, #FFD700); }

  /* 统计面板 */
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }
  .stat-box {
    text-align: center;
    padding: 12px;
    background: #f5f5f5;
    border-radius: var(--radius-sm);
  }
  .stat-box .stat-value { font-size: 20px; font-weight: 700; color: var(--primary); }
  .stat-box .stat-name { font-size: 12px; color: var(--text-light); margin-top: 2px; }

  /* 装饰槽位 */
  .deco-slot {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
    border: 1px dashed var(--border);
    border-radius: var(--radius-sm);
    margin-bottom: 8px;
  }
  .deco-slot .slot-label { font-size: 13px; font-weight: 600; width: 50px; }
  .deco-slot .slot-icon { font-size: 24px; }
  .deco-slot .slot-name { flex: 1; font-size: 13px; }

  /* 战斗动画 */
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
  .shake { animation: shake 0.3s ease; }

  @keyframes flash-red {
    0%, 100% { filter: none; }
    50% { filter: brightness(1.5) saturate(3) hue-rotate(-30deg); }
  }
  .flash-red { animation: flash-red 0.4s ease; }

  /* 升级/进化弹窗特效 */
  .levelup-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2000;
    animation: fadeIn 0.3s ease;
  }
  .levelup-content {
    text-align: center;
    color: #fff;
    animation: levelupBounce 0.5s ease;
  }
  .levelup-content .lu-emoji { font-size: 80px; animation: pet-breathe 1s ease-in-out infinite; }
  .levelup-content .lu-title { font-size: 28px; font-weight: 900; margin-top: 12px; }
  .levelup-content .lu-subtitle { font-size: 16px; margin-top: 8px; opacity: 0.8; }
  .levelup-content .lu-btn { margin-top: 24px; }

  @keyframes levelupBounce {
    0% { transform: scale(0.5); opacity: 0; }
    60% { transform: scale(1.1); }
    100% { transform: scale(1); opacity: 1; }
  }

  /* 宠物详情面板 */
  .pet-detail-stats {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
  .pet-stat-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px;
    background: #f5f5f5;
    border-radius: 8px;
    font-size: 13px;
  }
  .pet-stat-item .ps-icon { font-size: 18px; }
  .pet-stat-item .ps-val { font-weight: 700; margin-left: auto; }

  /* 段位信息 */
  .rank-info {
    text-align: center;
    padding: 20px;
    background: linear-gradient(135deg, #2d3436, #636e72);
    border-radius: var(--radius);
    color: #fff;
    margin-bottom: 16px;
  }
  .rank-info .rank-name { font-size: 28px; font-weight: 900; }
  .rank-info .rank-points { font-size: 14px; opacity: 0.8; margin-top: 4px; }
  .rank-info .rank-stats {
    display: flex;
    justify-content: center;
    gap: 24px;
    margin-top: 12px;
    font-size: 13px;
  }

  /* 设置项 */
  .setting-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 0;
    border-bottom: 1px solid var(--border);
  }
  .setting-item:last-child { border-bottom: none; }
  .setting-item .setting-label { font-size: 14px; font-weight: 600; }
  .setting-item .setting-desc { font-size: 12px; color: var(--text-light); }

  /* 开关 */
  .toggle-switch {
    width: 48px;
    height: 26px;
    background: #ccc;
    border-radius: 13px;
    position: relative;
    cursor: pointer;
    transition: background 0.2s;
  }
  .toggle-switch.on { background: var(--success); }
  .toggle-switch::after {
    content: '';
    position: absolute;
    width: 22px;
    height: 22px;
    background: #fff;
    border-radius: 50%;
    top: 2px;
    left: 2px;
    transition: left 0.2s;
    box-shadow: 0 1px 3px rgba(0,0,0,0.2);
  }
  .toggle-switch.on::after { left: 24px; }

  /* 响应式 */
  @media (max-width: 480px) {
    #game-container { max-width: 100%; }
    .pet-emoji { font-size: 64px; }
    .newgame-title { font-size: 28px; }
    .pet-select-card .ps-emoji { font-size: 44px; }
    .action-grid { grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .battle-actions { grid-template-columns: repeat(4, 1fr); gap: 6px; }
  }
  @media (min-width: 769px) {
    #game-container { max-width: 520px; }
    .pet-emoji { font-size: 96px; }
  }

  /* 隐藏辅助 */
  .hidden { display: none !important; }
  .text-center { text-align: center; }
  .mt-8 { margin-top: 8px; }
  .mt-12 { margin-top: 12px; }
  .mt-16 { margin-top: 16px; }
  .mb-8 { margin-bottom: 8px; }
  .mb-12 { margin-bottom: 12px; }
  .mb-16 { margin-bottom: 16px; }
  .gap-8 { gap: 8px; }
  .flex { display: flex; }
  .flex-col { flex-direction: column; }
  .items-center { align-items: center; }
  .justify-between { justify-content: space-between; }
  .flex-1 { flex: 1; }
  .text-sm { font-size: 13px; }
  .text-xs { font-size: 11px; }
  .text-light { color: var(--text-light); }
  .font-bold { font-weight: 700; }
  .w-full { width: 100%; }

  /* 成就墙筛选按钮 */
  .aw-filter-btn {
    padding: 6px 14px;
    border: 1px solid var(--border);
    border-radius: 20px;
    background: white;
    color: var(--text-light);
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
  }
  .aw-filter-btn.active {
    background: var(--primary);
    color: white;
    border-color: var(--primary);
  }
  .aw-filter-btn:hover {
    border-color: var(--primary);
  }
  /* 成就卡片动画 */
  .aw-card.unlocked {
    animation: achieveGlow 2s ease-in-out infinite alternate;
  }
  @keyframes achieveGlow {
    from { box-shadow: 0 0 5px rgba(255,107,107,0.1); }
    to { box-shadow: 0 0 15px rgba(255,107,107,0.2); }
  }
  /* 日记页面 */
  .diary-entry {
    background: white;
    border-radius: 12px;
    padding: 14px;
    margin-bottom: 10px;
    border-left: 4px solid var(--primary);
    box-shadow: 0 1px 4px rgba(0,0,0,0.05);
  }
  .diary-entry .diary-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }
  .diary-entry .diary-date {
    font-size: 11px;
    color: var(--text-light);
  }
  .diary-entry .diary-mood {
    font-size: 18px;
  }
  .diary-entry .diary-content {
    font-size: 14px;
    line-height: 1.6;
    color: var(--text);
  }
  .diary-entry .diary-pet-info {
    font-size: 11px;
    color: var(--text-light);
    margin-top: 6px;
    text-align: right;
  }
  .diary-type-icon {
    font-size: 12px;
    background: #f0f0f0;
    padding: 2px 6px;
    border-radius: 8px;
  }
  /* 白噪音面板 */
  .noise-panel {
    background: linear-gradient(135deg, #2d3436, #636e72);
    border-radius: 12px;
    padding: 14px;
    color: white;
  }
  .noise-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    margin-top: 10px;
  }
  .noise-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 10px 4px;
    border-radius: 10px;
    background: rgba(255,255,255,0.1);
    border: 2px solid transparent;
    cursor: pointer;
    transition: all 0.2s;
    color: white;
  }
  .noise-btn:hover {
    background: rgba(255,255,255,0.2);
    transform: translateY(-2px);
  }
  .noise-btn.active {
    border-color: #FFE66D;
    background: rgba(255,230,109,0.2);
  }
  .noise-btn .noise-icon {
    font-size: 24px;
    margin-bottom: 4px;
  }
  .noise-btn .noise-name {
    font-size: 11px;
  }
  .noise-volume {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-top: 10px;
  }
  .noise-volume input[type="range"] {
    flex: 1;
    accent-color: #FFE66D;
  }
  /* 小游戏卡片 */
  .memory-grid {
    display: grid;
    gap: 8px;
    justify-content: center;
  }
  .memory-card {
    width: 70px;
    height: 70px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    cursor: pointer;
    transition: transform 0.3s, box-shadow 0.3s;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    user-select: none;
  }
  .memory-card:hover {
    transform: scale(1.05);
  }
  .memory-card.flipped {
    background: white;
    border: 2px solid #667eea;
    box-shadow: 0 2px 8px rgba(102,126,234,0.3);
  }
  .memory-card.matched {
    background: linear-gradient(135deg, #a8e6cf, #88d8b0);
    border: 2px solid #00b894;
    opacity: 0.7;
  }
  .math-question {
    font-size: 28px;
    font-weight: 800;
    text-align: center;
    padding: 20px;
    color: var(--text);
  }
  .math-input {
    width: 120px;
    padding: 12px;
    font-size: 24px;
    text-align: center;
    border: 2px solid var(--border);
    border-radius: 12px;
    outline: none;
  }
  .math-input:focus {
    border-color: var(--primary);
  }
  .game-result {
    text-align: center;
    padding: 20px;
  }
  .game-result .result-icon {
    font-size: 48px;
    margin-bottom: 10px;
  }
  .game-result .result-title {
    font-size: 20px;
    font-weight: 800;
    margin-bottom: 8px;
  }
  .game-result .result-reward {
    font-size: 14px;
    color: var(--primary);
    margin-bottom: 4px;
  }
  .game-timer {
    font-size: 20px;
    font-weight: 700;
    text-align: center;
    padding: 8px;
    color: var(--text-light);
  }
  .game-timer.urgent {
    color: var(--danger);
    animation: pulse 0.5s ease-in-out infinite;
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
  .difficulty-btn {
    padding: 10px 16px;
    border: 2px solid var(--border);
    border-radius: 10px;
    background: white;
    cursor: pointer;
    text-align: center;
    transition: all 0.2s;
  }
  .difficulty-btn:hover {
    border-color: var(--primary);
    transform: translateY(-2px);
  }
  .difficulty-btn .diff-icon {
    font-size: 24px;
  }
  .difficulty-btn .diff-name {
    font-size: 13px;
    font-weight: 700;
    margin-top: 4px;
  }
  .difficulty-btn .diff-reward {
    font-size: 11px;
    color: var(--text-light);
    margin-top: 2px;
  }
`;


// ============================================================
// UIManager 类
// ============================================================

class UIManager {
  constructor(engine) {
    this.engine = engine;
    this.currentPage = null;
    this.selectedSubject = null;
    this.selectedDuration = null;
    this.selectedPetType = null;
    this._battleActionEnabled = true;
    this._taskTimerInterval = null;
    this._elements = {};
    this._achievementWallFilter = 'all';
    this._currentMiniGame = null;
    this._miniGameType = null;
    this._miniGameTimerInterval = null;
  }

  // 初始化
  init() {
    this._injectCSS();
    this._createDOM();
    this._bindEvents();
    this._bindEngineEvents();
    this._initNewGamePage();

    // 同步音效开关状态
    try {
      const settings = this.engine.gameState.getState().settings;
      if (settings && settings.soundEnabled === false) {
        this.engine.soundManager.setEnabled(false);
      }
    } catch(e) {}

    // 检查是否有存档
    const state = this.engine.gameState.getState();
    if (state.pet && state.pet.type && state.player.createdAt) {
      this.showPage('home');
      this.updateAll();
    } else {
      this.showPage('newgame');
    }
  }

  // 注入CSS
  _injectCSS() {
    const style = document.createElement('style');
    style.textContent = GAME_CSS;
    document.head.appendChild(style);
  }

  // 创建DOM结构
  _createDOM() {
    // 主容器
    const container = document.createElement('div');
    container.id = 'game-container';

    // 创建所有页面
    container.appendChild(this._createNewGamePage());
    container.appendChild(this._createHomePage());
    container.appendChild(this._createStudyPage());
    container.appendChild(this._createBattlePage());
    container.appendChild(this._createShopPage());
    container.appendChild(this._createAchievementsPage());
    container.appendChild(this._createMiniGamePage());
    container.appendChild(this._createAchievementWallPage());
    container.appendChild(this._createDiaryPage());
    container.appendChild(this._createMorePage());

    // 底部导航
    container.appendChild(this._createBottomNav());

    // Toast容器
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container';
    toastContainer.id = 'toast-container';
    document.body.appendChild(toastContainer);

    // 模态框容器
    const modalContainer = document.createElement('div');
    modalContainer.id = 'modal-container';
    document.body.appendChild(modalContainer);

    // 将game-container添加到#app内（而不是body）
    const appEl = document.getElementById('app');
    if (appEl) {
      appEl.appendChild(container);
    } else {
      document.body.appendChild(container);
    }
  }

  // ==================== 页面创建方法 ====================

  // 新游戏页面
  _createNewGamePage() {
    const page = this._createPage('newgame');
    page.innerHTML = `
      <div class="newgame-title">学习伙伴</div>
      <div class="newgame-subtitle">边养宠边学习，养成好习惯</div>
      <div class="grid-3 mb-16" id="pet-select-grid"></div>
      <input type="text" class="name-input" id="pet-name-input" placeholder="给宠物起个名字（可选）" maxlength="10">
      <button class="btn btn-primary btn-block" id="btn-start-game" style="font-size:16px;padding:14px;">
        开始冒险
      </button>
    `;
    return page;
  }

  // 首页
  _createHomePage() {
    const page = this._createPage('home');
    page.innerHTML = `
      <div id="player-bar" class="player-bar"></div>
      <div class="card pet-display" id="pet-display-card"></div>
      <div class="card">
        <div class="status-panel" id="status-panel"></div>
      </div>
      <div class="card">
        <div style="font-size:14px;font-weight:700;margin-bottom:10px;">互动</div>
        <div class="action-grid" id="action-grid"></div>
      </div>
    `;
    return page;
  }

  // 学习页面
  _createStudyPage() {
    const page = this._createPage('study');
    page.innerHTML = `
      <div class="study-stats" id="study-stats"></div>
      <div class="card">
        <div style="font-size:14px;font-weight:700;margin-bottom:10px;">选择学科</div>
        <div class="grid-3" id="subject-grid"></div>
      </div>
      <div class="card">
        <div style="font-size:14px;font-weight:700;margin-bottom:10px;">选择时长</div>
        <div class="grid-2" id="duration-grid"></div>
        <div id="custom-duration-area" class="hidden" style="margin-top:12px;padding:12px;background:#f8f9fa;border-radius:8px;">
          <div style="font-size:13px;color:#666;margin-bottom:8px;">自定义时长（最少40秒）</div>
          <div style="display:flex;align-items:center;gap:8px;">
            <input type="number" id="custom-seconds-input" min="40" max="3600" value="60" 
              style="flex:1;padding:10px;border:1px solid #ddd;border-radius:8px;font-size:15px;">
            <span style="color:#666;font-size:14px;">秒</span>
          </div>
          <div style="font-size:12px;color:#999;margin-top:6px;">预计奖励：<span id="custom-reward-preview">90金币 150经验</span></div>
        </div>
      </div>
      <div class="card noise-panel" style="margin-top:12px;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <div style="font-size:14px;font-weight:700;">🎵 白噪音</div>
          <button class="btn btn-small" id="btn-stop-noise" style="background:rgba(255,255,255,0.2);color:white;border:none;display:none;">停止</button>
        </div>
        <div class="noise-grid" id="noise-grid"></div>
        <div class="noise-volume" id="noise-volume-area" style="display:none;">
          <span style="font-size:12px;">🔈</span>
          <input type="range" id="noise-volume" min="0" max="100" value="30">
          <span style="font-size:12px;">🔊</span>
        </div>
      </div>
      <div id="start-task-area" class="hidden" style="margin-top:12px;">
        <button class="btn btn-primary btn-block" id="btn-start-task" style="font-size:15px;padding:14px;">
          开始学习
        </button>
      </div>
      <div id="active-task-area" class="hidden">
        <div class="active-task-panel" id="active-task-panel"></div>
      </div>
      <div class="card mt-16">
        <div style="font-size:14px;font-weight:700;margin-bottom:10px;">今日学科分布</div>
        <div class="subject-bar-chart" id="subject-chart"></div>
      </div>
      <div class="card">
        <div style="font-size:14px;font-weight:700;margin-bottom:8px;">连击奖励</div>
        <div id="streak-preview"></div>
      </div>
    `;
    return page;
  }

  // 对战页面
  _createBattlePage() {
    const page = this._createPage('battle');
    page.innerHTML = `
      <div class="rank-info" id="rank-info"></div>
      <div id="battle-menu">
        <div class="card">
          <div style="font-size:14px;font-weight:700;margin-bottom:12px;">选择对战模式</div>
          <div class="flex-col gap-8">
            <button class="btn btn-secondary btn-block" id="btn-friendly-battle">友谊赛</button>
            <button class="btn btn-primary btn-block" id="btn-ranked-battle">排位赛</button>
            <button class="btn btn-accent btn-block" id="btn-challenge-battle">挑战赛</button>
          </div>
        </div>
      </div>
      <div id="battle-arena-area" class="hidden"></div>
    `;
    return page;
  }

  // 商店页面
  _createShopPage() {
    const page = this._createPage('shop');
    page.innerHTML = `
      <div class="player-bar" id="shop-player-bar"></div>
      <div class="tab-bar" id="shop-tabs">
        <button class="tab-item active" data-tab="items">道具</button>
        <button class="tab-item" data-tab="decorations">装饰</button>
        <button class="tab-item" data-tab="rare-pets">稀有宠物</button>
      </div>
      <div id="shop-items-panel"></div>
      <div id="shop-decorations-panel" class="hidden"></div>
      <div id="shop-rare-pets-panel" class="hidden"></div>
    `;
    return page;
  }

  // 成就页面
  _createAchievementsPage() {
    const page = this._createPage('achievements');
    page.innerHTML = `
      <div class="card text-center">
        <div style="font-size:14px;font-weight:700;" id="ach-progress-text"></div>
        <div class="progress-bar mt-8">
          <div class="progress-fill progress-exp" id="ach-progress-bar" style="width:0%"></div>
        </div>
      </div>
      <div class="tab-bar" id="ach-tabs">
        <button class="tab-item active" data-tab="all">全部</button>
        <button class="tab-item" data-tab="study">学习</button>
        <button class="tab-item" data-tab="pet">宠物</button>
        <button class="tab-item" data-tab="special">特殊</button>
      </div>
      <div id="ach-list"></div>
      <div class="card mt-16">
        <div style="font-size:14px;font-weight:700;margin-bottom:12px;">统计面板</div>
        <div class="stats-grid" id="ach-stats-grid"></div>
      </div>
    `;
    return page;
  }

  // 成就墙页面
  _createAchievementWallPage() {
    const page = this._createPage('achievement-wall');
    page.innerHTML = `
      <div style="text-align:center;margin-bottom:16px;">
        <div style="font-size:22px;font-weight:800;background:linear-gradient(135deg,#FF6B6B,#FFE66D);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">🏆 成就殿堂</div>
        <div style="font-size:13px;color:var(--text-light);margin-top:4px;">收集所有成就，成为传奇训练家</div>
      </div>
      <div id="achievement-wall-progress" class="card" style="text-align:center;"></div>
      <div id="achievement-wall-filter" style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
        <button class="aw-filter-btn active" data-filter="all">全部</button>
        <button class="aw-filter-btn" data-filter="study">📚 学习</button>
        <button class="aw-filter-btn" data-filter="pet">🐾 宠物</button>
        <button class="aw-filter-btn" data-filter="special">⭐ 特殊</button>
        <button class="aw-filter-btn" data-filter="mini_game">🎮 游戏</button>
      </div>
      <div id="achievement-wall-grid" style="display:grid;grid-template-columns:repeat(2,1fr);gap:12px;"></div>
    `;
    return page;
  }

  // 小游戏页面
  _createMiniGamePage() {
    const page = this._createPage('minigame');
    page.innerHTML = `
      <div style="text-align:center;margin-bottom:16px;">
        <div style="font-size:22px;font-weight:800;">🎮 小游戏</div>
        <div style="font-size:13px;color:var(--text-light);margin-top:4px;">和宠物一起玩，赢取奖励！</div>
      </div>
      <div id="minigame-stats" class="card" style="display:flex;justify-content:space-around;text-align:center;"></div>
      <div id="minigame-select">
        <div class="card" style="margin-top:12px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <span style="font-size:32px;">🃏</span>
            <div>
              <div style="font-size:16px;font-weight:700;">记忆翻牌</div>
              <div style="font-size:12px;color:var(--text-light);">翻开卡片找到配对</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;" id="memory-difficulty"></div>
        </div>
        <div class="card" style="margin-top:12px;">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <span style="font-size:32px;">🧮</span>
            <div>
              <div style="font-size:16px;font-weight:700;">速算挑战</div>
              <div style="font-size:12px;color:var(--text-light);">快速计算数学题</div>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;" id="math-difficulty"></div>
        </div>
      </div>
      <div id="minigame-play" class="hidden"></div>
    `;
    return page;
  }

  // 更多页面
  _createMorePage() {
    const page = this._createPage('more');
    page.innerHTML = `
      <div class="card" id="checkin-panel"></div>
      <div class="card">
        <div style="font-size:14px;font-weight:700;margin-bottom:8px;">每日任务</div>
        <div id="daily-tasks-list"></div>
      </div>
      <div class="card">
        <div style="font-size:14px;font-weight:700;margin-bottom:8px;">每日挑战</div>
        <div id="daily-challenge"></div>
      </div>
      <div class="card">
        <div style="font-size:14px;font-weight:700;margin-bottom:8px;">宠物详情</div>
        <div id="pet-detail-panel"></div>
      </div>
      <div class="card">
        <div style="font-size:14px;font-weight:700;margin-bottom:8px;">背包</div>
        <div id="inventory-panel"></div>
      </div>
      <div class="card">
        <div style="font-size:14px;font-weight:700;margin-bottom:8px;">装饰管理</div>
        <div id="deco-manage-panel"></div>
      </div>
      <div class="card" id="pet-switch-panel">
        <div style="font-size:14px;font-weight:700;margin-bottom:8px;">宠物切换</div>
        <div id="pet-switch-list"></div>
      </div>
      <div class="card">
        <div style="font-size:14px;font-weight:700;margin-bottom:8px;">存档管理</div>
        <div class="flex-col gap-8" id="save-manage">
          <button class="btn btn-primary btn-block btn-small" id="btn-save">保存游戏</button>
          <button class="btn btn-secondary btn-block btn-small" id="btn-export">导出存档</button>
          <button class="btn btn-outline btn-block btn-small" id="btn-import">导入存档</button>
        </div>
      </div>
      <div class="card">
        <div style="font-size:14px;font-weight:700;margin-bottom:8px;">游戏设置</div>
        <div id="settings-panel"></div>
      </div>
    `;
    return page;
  }

  // 创建页面容器
  _createPage(id) {
    const page = document.createElement('div');
    page.className = 'game-page';
    page.id = `page-${id}`;
    return page;
  }

  // 底部导航
  _createBottomNav() {
    const nav = document.createElement('nav');
    nav.className = 'bottom-nav';
    nav.id = 'bottom-nav';
    const items = [
      { id: 'home', icon: '\u{1F3E0}', label: '主页' },
      { id: 'study', icon: '\u{1F4DA}', label: '学习' },
      { id: 'battle', icon: '\u2694\uFE0F', label: '对战' },
      { id: 'shop', icon: '\u{1F6D2}', label: '商店' },
      { id: 'achievements', icon: '\u{1F3C6}', label: '成就' },
      { id: 'minigame', icon: '🎮', label: '游戏' },
      { id: 'achievement-wall', icon: '🏛️', label: '成就墙' },
      { id: 'diary', icon: '📓', label: '日记' },
      { id: 'more', icon: '\u2699\uFE0F', label: '更多' }
    ];
    items.forEach(item => {
      const btn = document.createElement('button');
      btn.className = 'nav-item';
      btn.dataset.page = item.id;
      btn.innerHTML = `<span class="nav-icon">${item.icon}</span><span>${item.label}</span>`;
      btn.addEventListener('click', () => this.showPage(item.id));
      nav.appendChild(btn);
    });
    return nav;
  }

  // ==================== 事件绑定 ====================

  _bindEvents() {
    // 新游戏页面
    this._on('btn-start-game', 'click', () => this._handleStartGame());
    this._on('pet-name-input', 'keydown', (e) => {
      if (e.key === 'Enter') this._handleStartGame();
    });

    // 首页互动按钮通过事件委托
    const actionGrid = document.getElementById('action-grid');
    if (actionGrid) {
      actionGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.action-btn');
        if (btn && !btn.disabled) {
          const action = btn.dataset.action;
          this._handlePetAction(action);
        }
      });
    }

    // 学习页面
    const subjectGrid = document.getElementById('subject-grid');
    if (subjectGrid) {
      subjectGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.subject-btn');
        if (btn) {
          this.selectedSubject = btn.dataset.subject;
          this._updateStudyPage();
        }
      });
    }
    const durationGrid = document.getElementById('duration-grid');
    if (durationGrid) {
      durationGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.duration-card');
        if (card) {
          this.selectedDuration = card.dataset.duration;
          this._updateStudyPage();
        }
      });
    }
    this._on('btn-start-task', 'click', () => this._handleStartTask());

    // 自定义时长输入监听
    const customInput = document.getElementById('custom-seconds-input');
    if (customInput) {
      customInput.addEventListener('input', () => this._updateCustomRewardPreview());
      customInput.addEventListener('change', () => {
        // 确保最小值40
        const val = parseInt(customInput.value) || 40;
        if (val < 40) customInput.value = 40;
        this._updateCustomRewardPreview();
        this._updateStudyPage(); // 更新按钮状态
      });
    }

    // 白噪音
    const noiseGrid = document.getElementById('noise-grid');
    if (noiseGrid) {
      noiseGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('.noise-btn');
        if (!btn) return;
        const type = btn.dataset.noise;
        const state = this.engine.whiteNoiseManager.getState();
        
        if (state.currentType === type && state.isPlaying) {
          // 再次点击同一类型则停止
          this.engine.whiteNoiseManager.stop();
        } else {
          const result = this.engine.whiteNoiseManager.play(type);
          if (result.success) {
            this.showToast('🎵 ' + result.message, 'info');
          }
        }
        this._updateNoiseGrid();
      });
    }
    
    const stopNoiseBtn = document.getElementById('btn-stop-noise');
    if (stopNoiseBtn) {
      stopNoiseBtn.addEventListener('click', () => {
        this.engine.whiteNoiseManager.stop();
        this._updateNoiseGrid();
        this.showToast('已停止播放', 'info');
      });
    }
    
    const noiseVolume = document.getElementById('noise-volume');
    if (noiseVolume) {
      noiseVolume.addEventListener('input', () => {
        this.engine.whiteNoiseManager.setVolume(parseInt(noiseVolume.value) / 100);
      });
    }

    // 对战页面
    this._on('btn-friendly-battle', 'click', () => this._handleStartBattle('friendly'));
    this._on('btn-ranked-battle', 'click', () => this._handleStartBattle('ranked'));
    this._on('btn-challenge-battle', 'click', () => this._handleStartBattle('challenge'));

    // 商店标签切换
    const shopTabs = document.getElementById('shop-tabs');
    if (shopTabs) {
      shopTabs.addEventListener('click', (e) => {
        const tab = e.target.closest('.tab-item');
        if (tab) {
          shopTabs.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          this._updateShopTab(tab.dataset.tab);
        }
      });
    }

    // 商店道具通过事件委托
    const shopItems = document.getElementById('shop-items-panel');
    if (shopItems) {
      shopItems.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (btn) {
          const action = btn.dataset.action;
          const itemId = btn.dataset.itemId;
          if (action === 'buy') this._handleBuyItem(itemId);
          else if (action === 'use') this._handleUseItem(itemId);
        }
      });
    }

    // 商店装饰通过事件委托
    const shopDecos = document.getElementById('shop-decorations-panel');
    if (shopDecos) {
      shopDecos.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (btn) {
          const action = btn.dataset.action;
          const decoId = btn.dataset.decoId;
          if (action === 'buy-deco') this._handleBuyDecoration(decoId);
          else if (action === 'equip-deco') this._handleEquipDecoration(decoId);
        }
      });
    }

    // 稀有宠物通过事件委托
    const rarePets = document.getElementById('shop-rare-pets-panel');
    if (rarePets) {
      rarePets.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (btn && btn.dataset.action === 'unlock-pet') {
          this._handleUnlockPet(btn.dataset.petId);
        }
      });
    }

    // 成就标签切换
    const achTabs = document.getElementById('ach-tabs');
    if (achTabs) {
      achTabs.addEventListener('click', (e) => {
        const tab = e.target.closest('.tab-item');
        if (tab) {
          achTabs.querySelectorAll('.tab-item').forEach(t => t.classList.remove('active'));
          tab.classList.add('active');
          this._updateAchievementList(tab.dataset.tab);
        }
      });
    }

    // 更多页面按钮
    this._on('btn-save', 'click', () => {
      this.engine.saveGame();
      this.showToast('游戏已保存', 'success');
    });
    this._on('btn-export', 'click', () => this._handleExportSave());
    this._on('btn-import', 'click', () => this._handleImportSave());

    // 签到按钮通过事件委托
    const checkinPanel = document.getElementById('checkin-panel');
    if (checkinPanel) {
      checkinPanel.addEventListener('click', (e) => {
        if (e.target.closest('#btn-checkin')) {
          this._handleCheckin();
        }
      });
    }

    // 背包使用道具事件委托
    const invPanel = document.getElementById('inventory-panel');
    if (invPanel) {
      invPanel.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action="use-inv"]');
        if (btn) {
          this._handleUseItem(btn.dataset.itemId);
        }
      });
    }

    // 装饰管理事件委托
    const decoManage = document.getElementById('deco-manage-panel');
    if (decoManage) {
      decoManage.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action]');
        if (btn) {
          if (btn.dataset.action === 'unequip') {
            this._handleUnequipDecoration(btn.dataset.slot);
          }
        }
      });
    }

    // 宠物切换事件委托
    const petSwitch = document.getElementById('pet-switch-list');
    if (petSwitch) {
      petSwitch.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-action="switch-pet"]');
        if (btn) {
          this._handleSwitchPet(btn.dataset.petId);
        }
      });
    }

    // 成就墙筛选
    const awFilterBtns = document.querySelectorAll('.aw-filter-btn');
    if (awFilterBtns.length > 0) {
      awFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          awFilterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          this._achievementWallFilter = btn.dataset.filter;
          this._updateAchievementWallPage();
        });
      });
    }

    // 小游戏
    const minigameSelect = document.getElementById('minigame-select');
    if (minigameSelect) {
      minigameSelect.addEventListener('click', (e) => {
        const btn = e.target.closest('.difficulty-btn');
        if (btn) {
          const game = btn.dataset.game;
          const diff = btn.dataset.diff;
          this._startMiniGame(game, diff);
        }
      });
    }
  }

  // 绑定引擎事件
  _bindEngineEvents() {
    this.engine.on('statusWarning', (data) => {
      this.showToast(data.message || '宠物状态不佳', 'warning');
    });

    this.engine.on('taskComplete', (data) => {
      if (data.autoCompleted) {
        this._handleTaskComplete(data.taskId);
      }
    });

    this.engine.on('newDay', (data) => {
      this.showToast('新的一天开始了！每日任务已刷新', 'info');
      this.updateAll();
    });
  }

  // 辅助方法：绑定元素事件
  _on(id, event, handler) {
    const el = document.getElementById(id);
    if (el) el.addEventListener(event, handler);
  }

  // ==================== 页面切换 ====================

  showPage(pageId) {
    // 隐藏所有页面
    document.querySelectorAll('.game-page').forEach(p => p.classList.remove('active'));

    // 显示目标页面
    const page = document.getElementById(`page-${pageId}`);
    if (page) {
      page.classList.add('active');
      this.currentPage = pageId;
    }

    // 更新导航高亮
    document.querySelectorAll('.nav-item').forEach(item => {
      item.classList.toggle('active', item.dataset.page === pageId);
    });

    // 显示/隐藏底部导航（新游戏页面隐藏）
    const nav = document.getElementById('bottom-nav');
    if (nav) {
      nav.style.display = pageId === 'newgame' ? 'none' : 'flex';
    }

    // 切换页面时刷新数据
    switch (pageId) {
      case 'minigame': this._updateMiniGamePage(); break;
      case 'achievement-wall': this._updateAchievementWallPage(); break;
      case 'diary': this._updateDiaryPage(); break;
    }
    this.updateAll();
  }

  // ==================== Toast提示 ====================

  showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    // 根据类型播放音效
    try {
      const snd = this.engine.soundManager;
      if (type === 'success') snd.success();
      else if (type === 'error') snd.error();
      else if (type === 'warning') snd.warning();
    } catch(e) {}

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 3000);
  }

  // ==================== 模态框 ====================

  showModal(title, content, buttons = []) {
    const container = document.getElementById('modal-container');
    if (!container) return;

    // 清除旧模态框
    container.innerHTML = '';

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
      <div class="modal-title">${title}</div>
      <div class="modal-content">${content}</div>
    `;

    const btnContainer = document.createElement('div');
    btnContainer.className = 'modal-buttons';

    if (buttons.length === 0) {
      buttons = [{ text: '确定', type: 'primary', action: () => this._closeModal() }];
    }

    buttons.forEach(btn => {
      const button = document.createElement('button');
      button.className = `btn btn-${btn.type || 'primary'}`;
      button.textContent = btn.text;
      button.addEventListener('click', () => {
        if (btn.action) btn.action();
        this._closeModal();
      });
      btnContainer.appendChild(button);
    });

    modal.appendChild(btnContainer);
    overlay.appendChild(modal);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this._closeModal();
    });
    container.appendChild(overlay);

    return overlay;
  }

  _closeModal() {
    const container = document.getElementById('modal-container');
    if (container) container.innerHTML = '';
  }

  // 显示确认对话框
  showConfirm(title, message, onConfirm) {
    this.showModal(title, message, [
      { text: '取消', type: 'outline', action: () => {} },
      { text: '确定', type: 'primary', action: onConfirm }
    ]);
  }

  // 显示升级弹窗
  showLevelUpModal(level) {
    const container = document.getElementById('modal-container');
    if (!container) return;
    container.innerHTML = '';

    const overlay = document.createElement('div');
    overlay.className = 'levelup-overlay';
    const petEmoji = this.engine.petManager.getPetEmoji();
    overlay.innerHTML = `
      <div class="levelup-content">
        <div class="lu-emoji">${petEmoji}</div>
        <div class="lu-title">等级提升!</div>
        <div class="lu-subtitle">宠物升到了 ${level} 级</div>
        <div class="lu-btn">
          <button class="btn btn-primary" id="btn-close-levelup">太棒了</button>
        </div>
      </div>
    `;
    container.appendChild(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.id === 'btn-close-levelup') {
        container.innerHTML = '';
      }
    });
  }

  // 显示进化弹窗
  showEvolutionModal(stageName) {
    const container = document.getElementById('modal-container');
    if (!container) return;
    container.innerHTML = '';

    const overlay = document.createElement('div');
    overlay.className = 'levelup-overlay';
    const petEmoji = this.engine.petManager.getPetEmoji();
    overlay.innerHTML = `
      <div class="levelup-content">
        <div class="lu-emoji">${petEmoji}</div>
        <div class="lu-title">进化成功!</div>
        <div class="lu-subtitle">宠物进化为「${stageName}」</div>
        <div class="lu-btn">
          <button class="btn btn-secondary" id="btn-close-evo">好厉害</button>
        </div>
      </div>
    `;
    container.appendChild(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.id === 'btn-close-evo') {
        container.innerHTML = '';
      }
    });
  }

  // 显示成就解锁弹窗
  showAchievementModal(achievement) {
    const container = document.getElementById('modal-container');
    if (!container) return;
    container.innerHTML = '';

    const rewardText = [];
    if (achievement.reward.coins) rewardText.push(`金币+${achievement.reward.coins}`);
    if (achievement.reward.diamonds) rewardText.push(`钻石+${achievement.reward.diamonds}`);
    if (achievement.reward.exp) rewardText.push(`经验+${achievement.reward.exp}`);

    const overlay = document.createElement('div');
    overlay.className = 'levelup-overlay';
    overlay.innerHTML = `
      <div class="levelup-content">
        <div class="lu-emoji">\u{1F3C6}</div>
        <div class="lu-title">成就解锁!</div>
        <div class="lu-subtitle">${achievement.name}</div>
        <div style="font-size:13px;opacity:0.7;margin-top:4px;">${achievement.desc}</div>
        <div style="font-size:13px;color:#FFE66D;margin-top:8px;">${rewardText.join(' ')}</div>
        <div class="lu-btn">
          <button class="btn btn-accent" id="btn-close-ach">领取奖励</button>
        </div>
      </div>
    `;
    container.appendChild(overlay);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay || e.target.id === 'btn-close-ach') {
        container.innerHTML = '';
      }
    });
  }

  // ==================== 全局刷新 ====================

  updateAll() {
    if (!this.currentPage) return;
    switch (this.currentPage) {
      case 'home': this._updateHomePage(); break;
      case 'study': this._updateStudyPage(); break;
      case 'battle': this._updateBattlePage(); break;
      case 'shop': this._updateShopPage(); break;
      case 'achievements': this._updateAchievementsPage(); break;
      case 'minigame': this._updateMiniGamePage(); break;
      case 'achievement-wall': this._updateAchievementWallPage(); break;
      case 'diary': this._updateDiaryPage(); break;
      case 'more': this._updateMorePage(); break;
    }
  }

  // ==================== 首页更新 ====================

  _updateHomePage() {
    const state = this.engine.gameState.getState();
    const pet = state.pet;
    const player = state.player;
    const petMgr = this.engine.petManager;
    const mood = petMgr.getMood();
    const evoStage = petMgr.getEvolutionStage();
    const expNeeded = petMgr.getExpToNextLevel();
    const expPercent = expNeeded > 0 ? Math.min(100, (pet.exp / expNeeded) * 100) : 0;

    // 玩家信息栏
    const playerBar = document.getElementById('player-bar');
    if (playerBar) {
      playerBar.innerHTML = `
        <span class="level-badge">Lv.${pet.level}</span>
        <div class="currencies">
          <span>\u{1FA99} ${player.coins}</span>
          <span>\u{1F48E} ${player.diamonds}</span>
        </div>
      `;
    }

    // 宠物展示
    const petDisplay = document.getElementById('pet-display-card');
    if (petDisplay) {
      const petEmoji = petMgr.getPetEmoji();
      petDisplay.innerHTML = `
        <span class="pet-emoji">${petEmoji}</span>
        <div class="pet-name">${pet.nickname || pet.name}</div>
        <div class="pet-info">
          <span>Lv.${pet.level}</span>
          <span class="rarity-tag rarity-common" style="font-size:10px;">${evoStage.name}</span>
          <span>${pet.type === 'dragon' ? '\u{1F525}火' : pet.type === 'cat' ? '\u{1F32C}\u{98CE}' : '\u{1F30D}\u{5730}'}</span>
        </div>
        <div style="margin-top:8px;">
          <div class="progress-bar progress-exp">
            <div class="progress-fill" style="width:${expPercent}%"></div>
          </div>
          <div style="font-size:11px;color:var(--text-light);margin-top:4px;">EXP ${pet.exp}/${expNeeded}</div>
        </div>
        <div class="pet-mood">${mood.emoji} ${mood.mood}</div>
      `;
    }

    // 状态面板
    const statusPanel = document.getElementById('status-panel');
    if (statusPanel) {
      const statuses = [
        { key: 'hunger', icon: '\u{1F356}', label: '饥饿', value: pet.hunger, cls: 'progress-hunger' },
        { key: 'happiness', icon: '\u{1F60A}', label: '快乐', value: pet.happiness, cls: 'progress-happiness' },
        { key: 'energy', icon: '\u26A1', label: '精力', value: pet.energy, cls: 'progress-energy' },
        { key: 'health', icon: '\u2764\uFE0F', label: '健康', value: pet.health, cls: 'progress-health' }
      ];
      statusPanel.innerHTML = statuses.map(s => `
        <div class="status-row ${s.value < 20 ? 'status-low' : ''}">
          <span class="status-icon">${s.icon}</span>
          <div class="status-bar">
            <div class="progress-bar ${s.cls}">
              <div class="progress-fill" style="width:${s.value}%"></div>
            </div>
          </div>
          <span class="status-value">${Math.floor(s.value)}</span>
        </div>
      `).join('');
    }

    // 互动按钮
    const actionGrid = document.getElementById('action-grid');
    if (actionGrid) {
      const now = Date.now();
      const cooldowns = pet.interactionCooldowns || {};

      // 喂食冷却（无冷却，但有价格）
      const feedCooldown = '';
      // 玩耍冷却 2小时
      const playCd = cooldowns.play ? now - cooldowns.play : 0;
      const playRemaining = Math.max(0, 2 * 3600000 - playCd);
      const playCdText = playRemaining > 0 ? `${Math.ceil(playRemaining / 60000)}分` : '';
      const playDisabled = playRemaining > 0 ? 'disabled' : '';

      // 抚摸冷却 30分钟
      const petCd = cooldowns.pet ? now - cooldowns.pet : 0;
      const petRemaining = Math.max(0, 30 * 60000 - petCd);
      const petCdText = petRemaining > 0 ? `${Math.ceil(petRemaining / 60000)}分` : '';
      const petDisabled = petRemaining > 0 ? 'disabled' : '';

      // 休息冷却 4小时
      const restCd = cooldowns.rest ? now - cooldowns.rest : 0;
      const restRemaining = Math.max(0, 4 * 3600000 - restCd);
      const restCdText = restRemaining > 0 ? `${Math.ceil(restRemaining / 60000)}分` : '';
      const restDisabled = restRemaining > 0 ? 'disabled' : '';

      actionGrid.innerHTML = `
        <div class="action-btn" data-action="feed">
          <span class="action-icon">\u{1F356}</span>
          <span class="action-label">喂食</span>
          <span class="action-info">需道具</span>
        </div>
        <div class="action-btn" data-action="play" ${playDisabled}>
          <span class="action-icon">\u{1F3AE}</span>
          <span class="action-label">玩耍</span>
          <span class="action-info">${playCdText || '快乐+25'}</span>
        </div>
        <div class="action-btn" data-action="pet_interact" ${petDisabled}>
          <span class="action-icon">\u270B</span>
          <span class="action-label">抚摸</span>
          <span class="action-info">${petCdText || '亲密度+5'}</span>
        </div>
        <div class="action-btn" data-action="rest" ${restDisabled}>
          <span class="action-icon">\u{1F4A4}</span>
          <span class="action-label">休息</span>
          <span class="action-info">${restCdText || '精力+50'}</span>
        </div>
        <div class="action-btn" data-action="train">
          <span class="action-icon">\u{1F4AA}</span>
          <span class="action-label">训练</span>
          <span class="action-info">精力-20</span>
        </div>
        <div class="action-btn" data-action="evolve_check">
          <span class="action-icon">\u2728</span>
          <span class="action-label">进化</span>
          <span class="action-info">${evoStage.name}</span>
        </div>
      `;
    }
  }

  // ==================== 宠物互动处理 ====================

  _handlePetAction(action) {
    let result;
    try { this.engine.soundManager.click(); } catch(e) {}
    switch (action) {
      case 'feed':
        try { this.engine.soundManager.feed(); } catch(e) {}
        this._showFeedModal();
        return;
      case 'play':
        try { this.engine.soundManager.play(); } catch(e) {}
        result = this.engine.petManager.play();
        break;
      case 'pet_interact':
        try { this.engine.soundManager.pet(); } catch(e) {}
        result = this.engine.petManager.pet_interact();
        if (result.success) {
          this.engine.gameState.state.daily.interactedPet = true;
        }
        break;
      case 'rest':
        try { this.engine.soundManager.rest(); } catch(e) {}
        result = this.engine.petManager.rest();
        break;
      case 'train':
        try { this.engine.soundManager.train(); } catch(e) {}
        result = this.engine.petManager.train();
        break;
      case 'evolve_check':
        this._handleEvolveCheck();
        return;
      default:
        return;
    }

    if (result) {
      this.showToast(result.message, result.success ? 'success' : 'warning');
      if (result.success) {
        this._checkLevelUpAndEvolution();
      }
    }
    this.engine.saveGame();
    this.updateAll();
  }

  // 显示喂食选择模态框
  _showFeedModal() {
    const inventory = this.engine.shopManager.getPlayerInventory();
    const foodItems = inventory.items.filter(item => {
      const def = GameData.SHOP_ITEMS[item.id];
      return def && (def.category === 'food' || def.category === 'medicine');
    });

    if (foodItems.length === 0) {
      this.showToast('背包中没有食物或药品，请先到商店购买', 'warning');
      return;
    }

    // 统计道具数量
    const itemCounts = {};
    foodItems.forEach(item => {
      if (!itemCounts[item.id]) {
        itemCounts[item.id] = { ...item, count: 0 };
      }
      itemCounts[item.id].count++;
    });

    const itemsHtml = Object.values(itemCounts).map(item => {
      const def = GameData.SHOP_ITEMS[item.id];
      return `
        <div class="inventory-item" style="cursor:pointer;border:1px solid var(--border);border-radius:8px;margin-bottom:6px;padding:10px;" data-action="feed-item" data-item-id="${item.id}">
          <span style="font-size:24px;">${def.icon}</span>
          <div style="flex:1;">
            <div style="font-size:13px;font-weight:600;">${def.name} x${item.count}</div>
            <div style="font-size:11px;color:var(--text-light);">${def.desc}</div>
          </div>
        </div>
      `;
    }).join('');

    const modal = this.showModal('选择食物', itemsHtml, [
      { text: '取消', type: 'outline', action: () => {} }
    ]);

    // 绑定道具点击
    if (modal) {
      modal.querySelectorAll('[data-action="feed-item"]').forEach(el => {
        el.addEventListener('click', () => {
          const itemId = el.dataset.itemId;
          const result = this.engine.petManager.feed(itemId);
          this._closeModal();
          this.showToast(result.message, result.success ? 'success' : 'error');
          if (result.success) {
            this._checkLevelUpAndEvolution();
          }
          this.engine.saveGame();
          this.updateAll();
        });
      });
    }
  }

  // 检查升级和进化
  _checkLevelUpAndEvolution() {
    const pet = this.engine.gameState.state.pet;
    const oldLevel = pet.level;

    // 检查升级
    const leveledUp = this.engine.petManager.checkLevelUp();
    if (leveledUp) {
      try { this.engine.soundManager.levelUp(); } catch(e) {}
      this.showLevelUpModal(pet.level);
      // 检查可解锁的技能
      const availableSkills = this.engine.petManager.getAvailableSkills();
      availableSkills.forEach(skill => {
        if (skill.canUnlock) {
          this.engine.petManager.unlockSkill(skill.id);
          this.showToast(`解锁新技能「${skill.name}」`, 'success');
        }
      });
    }

    // 检查进化
    const evoStage = this.engine.petManager.checkEvolution();
    if (evoStage) {
      setTimeout(() => {
        this.showConfirm('可以进化了', `宠物满足条件，可以进化为「${evoStage.name}」！是否立即进化？`, () => {
          const result = this.engine.petManager.evolve();
          if (result.success) {
            try { this.engine.soundManager.evolution(); } catch(e) {}
            this.showEvolutionModal(evoStage.name);
            this.engine.achievementManager.checkAchievements();
          }
          this.engine.saveGame();
          this.updateAll();
        });
      }, leveledUp ? 1500 : 0);
    }

    // 检查成就
    const newAchievements = this.engine.achievementManager.checkAchievements();
    newAchievements.forEach((ach, i) => {
      setTimeout(() => this.showAchievementModal(ach), (leveledUp ? 2000 : 500) + i * 1000);
    });
  }

  // 检查进化
  _handleEvolveCheck() {
    const evoStage = this.engine.petManager.checkEvolution();
    if (evoStage) {
      this.showConfirm('进化', `宠物可以进化为「${evoStage.name}」！是否进化？`, () => {
        const result = this.engine.petManager.evolve();
        if (result.success) {
          this.showEvolutionModal(evoStage.name);
          this.engine.achievementManager.checkAchievements();
        }
        this.engine.saveGame();
        this.updateAll();
      });
    } else {
      const currentStage = this.engine.petManager.getEvolutionStage();
      const nextStageIndex = this.engine.gameState.state.pet.evolution + 1;
      const nextStage = GameData.EVOLUTION_STAGES[nextStageIndex];
      if (nextStage) {
        this.showToast(`距离下次进化还需达到 ${nextStage.levelReq} 级（当前${this.engine.gameState.state.pet.level}级）`, 'info');
      } else {
        this.showToast('宠物已经是最高进化阶段了', 'info');
      }
    }
  }

  // ==================== 新游戏处理 ====================

  _handleStartGame() {
    if (!this.selectedPetType) {
      this.showToast('请先选择一只宠物', 'warning');
      return;
    }
    const nameInput = document.getElementById('pet-name-input');
    const petName = nameInput ? nameInput.value.trim() : '';
    this.engine.newGame(this.selectedPetType, petName || null);
    this.showToast('欢迎来到学习伙伴！', 'success');
    this.showPage('home');
  }

  // ==================== 学习页面更新 ====================

  _updateStudyPage() {
    const todayProgress = this.engine.taskManager.getTodayProgress();
    const studyStats = this.engine.taskManager.getStudyStats();
    const activeTask = this.engine.taskManager.getActiveTask();

    // 今日统计
    const studyStatsEl = document.getElementById('study-stats');
    if (studyStatsEl) {
      studyStatsEl.innerHTML = `
        <div>
          <div class="stat-num">${todayProgress.hours}h${todayProgress.minutes % 60}m</div>
          <div class="stat-label">今日学习</div>
        </div>
        <div>
          <div class="stat-num">${todayProgress.tasks}</div>
          <div class="stat-label">完成任务</div>
        </div>
        <div>
          <div class="stat-num">${studyStats.currentStreak}</div>
          <div class="stat-label">连击天数</div>
        </div>
      `;
    }

    // 学科选择
    const subjectGrid = document.getElementById('subject-grid');
    if (subjectGrid) {
      subjectGrid.innerHTML = Object.entries(GameData.SUBJECTS).map(([key, subj]) => `
        <div class="subject-btn ${this.selectedSubject === key ? 'selected' : ''}" data-subject="${key}">
          <span class="subj-icon">${subj.icon}</span>
          <span class="subj-name">${subj.name}</span>
        </div>
      `).join('');
    }

    // 时长选择
    const durationGrid = document.getElementById('duration-grid');
    if (durationGrid) {
      durationGrid.innerHTML = Object.entries(GameData.TASK_DURATIONS).map(([key, dur]) => {
        // 自定义时长显示不同内容
        const detail = dur.isCustom 
          ? '最少40秒 | 自定奖励'
          : `${dur.minutes}分钟 | ${dur.baseCoins}\u{1FA99} ${dur.baseExp}EXP`;
        return `
          <div class="duration-card ${this.selectedDuration === key ? 'selected' : ''}" data-duration="${key}">
            <div class="dur-icon">${dur.icon}</div>
            <div class="dur-name">${dur.name}</div>
            <div class="dur-detail">${detail}</div>
          </div>
        `;
      }).join('');
    }

    // 自定义时长区域显示/隐藏
    const customArea = document.getElementById('custom-duration-area');
    if (customArea) {
      const isCustom = this.selectedDuration === 'custom';
      customArea.classList.toggle('hidden', !isCustom);
      if (isCustom) {
        this._updateCustomRewardPreview();
      }
    }

    // 开始任务按钮
    const startArea = document.getElementById('start-task-area');
    const activeArea = document.getElementById('active-task-area');
    if (startArea && activeArea) {
      if (activeTask) {
        startArea.classList.add('hidden');
        activeArea.classList.remove('hidden');
        this._updateActiveTaskPanel(activeTask);
      } else {
        startArea.classList.remove('hidden');
        activeArea.classList.add('hidden');
        const btn = document.getElementById('btn-start-task');
        if (btn) {
          // 自定义时长需要额外检查输入值
          let canStart = !!this.selectedSubject && !!this.selectedDuration;
          if (canStart && this.selectedDuration === 'custom') {
            const input = document.getElementById('custom-seconds-input');
            const seconds = parseInt(input?.value || 0);
            canStart = seconds >= 40;
          }
          btn.disabled = !canStart;
        }
      }
    }

    // 学科分布
    this._updateSubjectChart();

    // 连击奖励预览
    this._updateStreakPreview();

    // 白噪音按钮
    this._updateNoiseGrid();
  }

  // 更新自定义时长奖励预览
  _updateCustomRewardPreview() {
    const input = document.getElementById('custom-seconds-input');
    const preview = document.getElementById('custom-reward-preview');
    if (!input || !preview) return;

    const seconds = Math.max(40, parseInt(input.value) || 40);
    const minutes = seconds / 60;
    
    // 计算奖励（使用 CUSTOM_REWARD_PER_MINUTE）
    const coins = Math.floor(minutes * (GameData.CUSTOM_REWARD_PER_MINUTE?.coins || 1.5));
    const exp = Math.floor(minutes * (GameData.CUSTOM_REWARD_PER_MINUTE?.exp || 2.5));
    
    preview.textContent = `${coins}金币 ${exp}经验`;
  }

  // 更新活跃任务面板
  _updateActiveTaskPanel(task) {
    const panel = document.getElementById('active-task-panel');
    if (!panel) return;

    const now = Date.now();
    const remaining = Math.max(0, task.endTime - now);
    const totalDuration = task.durationMinutes * 60 * 1000;
    const progress = Math.min(100, ((totalDuration - remaining) / totalDuration) * 100);
    const mins = Math.floor(remaining / 60000);
    const secs = Math.floor((remaining % 60000) / 1000);
    const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    const subjDef = GameData.SUBJECTS[task.subject];
    const durDef = GameData.TASK_DURATIONS[task.duration];
    const petEmoji = this.engine.petManager.getPetEmoji();

    // 自定义时长显示秒数
    const durationDisplay = task.isCustom && task.durationSeconds 
      ? `${task.durationSeconds}秒` 
      : (durDef ? durDef.name : '');
    
    panel.innerHTML = `
      <div class="task-subject">${subjDef ? subjDef.icon : ''} ${subjDef ? subjDef.name : task.subject} - ${durationDisplay}</div>
      <div class="task-timer">${timeStr}</div>
      <div class="task-progress-bar">
        <div class="task-progress-fill" style="width:${progress}%"></div>
      </div>
      <div class="task-pet">${petEmoji} 陪伴学习中...</div>
      <button class="btn btn-danger btn-small mt-12" id="btn-cancel-task">取消任务</button>
    `;

    // 绑定取消按钮
    const cancelBtn = document.getElementById('btn-cancel-task');
    if (cancelBtn) {
      cancelBtn.onclick = () => {
        this.showConfirm('取消任务', '确定要取消当前学习任务吗？取消后将不会获得奖励。', () => {
          this.engine.taskManager.cancelTask(task.id);
          this._stopTaskTimer();
          this.showToast('任务已取消', 'info');
          this.engine.saveGame();
          this.updateAll();
        });
      };
    }
  }

  // 启动任务计时器
  _startTaskTimer(taskId) {
    this._stopTaskTimer();
    this._taskTimerInterval = setInterval(() => {
      const task = this.engine.taskManager.getActiveTask();
      if (!task) {
        this._stopTaskTimer();
        return;
      }
      this._updateActiveTaskPanel(task);

      // 检查是否完成
      const result = this.engine.taskManager.tick(task.id);
      if (result && result.finished) {
        this._stopTaskTimer();
        this._handleTaskComplete(task.id);
      }
    }, 1000);
  }

  // 停止任务计时器
  _stopTaskTimer() {
    if (this._taskTimerInterval) {
      clearInterval(this._taskTimerInterval);
      this._taskTimerInterval = null;
    }
  }

  // 任务完成处理
  _handleTaskComplete(taskId) {
    const result = this.engine.taskManager.completeTask(taskId);
    if (result.success) {
      try { this.engine.soundManager.taskComplete(); } catch(e) {}
      const rewardText = result.isPerfect
        ? `完美完成！获得 ${result.rewards.coins}金币, ${result.rewards.exp}经验 (+10金币奖励)`
        : `任务完成！获得 ${result.rewards.coins}金币, ${result.rewards.exp}经验`;
      this.showToast(rewardText, 'success');
      this._checkLevelUpAndEvolution();
    } else {
      this.showToast(result.message, 'warning');
    }
    this.engine.saveGame();
    this.updateAll();
  }

  // 开始任务
  _handleStartTask() {
    if (!this.selectedSubject || !this.selectedDuration) {
      this.showToast('请选择学科和时长', 'warning');
      return;
    }

    // 检查宠物状态
    const statusEffects = this.engine.petManager.getStatusEffects();
    if (!statusEffects.canStudy) {
      this.showToast(statusEffects.warnings[0] || '宠物状态不佳，无法学习', 'warning');
      return;
    }
    if (statusEffects.warnings.length > 0) {
      this.showToast(statusEffects.warnings[0], 'warning');
    }

    // 处理自定义时长
    let customSeconds = null;
    if (this.selectedDuration === 'custom') {
      const input = document.getElementById('custom-seconds-input');
      customSeconds = parseInt(input?.value || 40);
      if (customSeconds < 40) {
        this.showToast('自定义时长不能少于40秒', 'warning');
        return;
      }
      // 保存到state
      this.engine.gameState.state.customTaskSeconds = customSeconds;
    }

    const result = this.engine.taskManager.startTask(this.selectedSubject, this.selectedDuration, customSeconds);
    if (result.success) {
      try { this.engine.soundManager.taskStart(); } catch(e) {}
      this.showToast('学习任务开始！加油！', 'success');
      this._startTaskTimer(result.taskId.id);
    } else {
      this.showToast(result.message, 'warning');
    }
    this.engine.saveGame();
    this.updateAll();
  }

  // 学科分布图
  _updateSubjectChart() {
    const chart = document.getElementById('subject-chart');
    if (!chart) return;

    const distribution = this.engine.taskManager.getSubjectDistribution();
    const entries = Object.entries(distribution).filter(([k, v]) => v.minutes > 0);
    const maxMinutes = Math.max(1, ...entries.map(([k, v]) => v.minutes));

    if (entries.length === 0) {
      chart.innerHTML = '<div style="text-align:center;color:var(--text-light);font-size:13px;padding:12px;">今天还没有学习记录</div>';
      return;
    }

    chart.innerHTML = entries.map(([key, subj]) => `
      <div class="subject-bar-row">
        <span class="bar-label">${subj.icon} ${subj.name}</span>
        <div class="bar-track">
          <div class="bar-fill" style="width:${(subj.minutes / maxMinutes) * 100}%;background:${subj.color}"></div>
        </div>
        <span class="bar-value">${subj.minutes}分</span>
      </div>
    `).join('');
  }

  // 连击奖励预览
  _updateStreakPreview() {
    const el = document.getElementById('streak-preview');
    if (!el) return;

    const streak = this.engine.gameState.state.study.currentStreak;
    let nextMilestone, nextBonus;
    if (streak < 3) { nextMilestone = 3; nextBonus = '1.1倍'; }
    else if (streak < 7) { nextMilestone = 7; nextBonus = '1.3倍'; }
    else if (streak < 14) { nextMilestone = 14; nextBonus = '1.5倍'; }
    else if (streak < 30) { nextMilestone = 30; nextBonus = '2.0倍'; }
    else { nextMilestone = null; nextBonus = '已满'; }

    if (nextMilestone) {
      el.innerHTML = `
        <div style="font-size:13px;display:flex;align-items:center;justify-content:space-between;">
          <span>当前连击: <strong>${streak}天</strong></span>
          <span style="color:var(--secondary);">下一个里程碑: ${nextMilestone}天 (${nextBonus})</span>
        </div>
      `;
    } else {
      el.innerHTML = `
        <div style="font-size:13px;text-align:center;color:var(--secondary);">
          连击${streak}天！已达到最高奖励倍率
        </div>
      `;
    }
  }

  // ==================== 对战页面更新 ====================

  _updateBattlePage() {
    const rank = this.engine.battleManager.getRank();
    const battleState = this.engine.battleManager.getBattleState();

    // 段位信息
    const rankInfo = document.getElementById('rank-info');
    if (rankInfo) {
      rankInfo.innerHTML = `
        <div class="rank-name">${rank.rank}</div>
        <div class="rank-points">${rank.rankPoints}积分</div>
        <div class="rank-stats">
          <span>\u{1F3C6} ${rank.wins}胜</span>
          <span>\u{1F480} ${rank.losses}负</span>
          <span>\u{1F4AA} ${rank.winStreak}连胜</span>
          <span>\u{1F4CA} ${rank.winRate}%胜率</span>
        </div>
      `;
    }

    // 如果有进行中的对战
    if (battleState && battleState.active) {
      document.getElementById('battle-menu').classList.add('hidden');
      document.getElementById('battle-arena-area').classList.remove('hidden');
      this._renderBattleArena(battleState);
    } else {
      document.getElementById('battle-menu').classList.remove('hidden');
      document.getElementById('battle-arena-area').classList.add('hidden');
    }
  }

  // 渲染对战界面
  _renderBattleArena(battleState) {
    const area = document.getElementById('battle-arena-area');
    if (!area) return;

    const player = battleState.player;
    const enemy = battleState.enemy;
    const playerHpPercent = Math.max(0, (player.currentHp / player.maxHp) * 100);
    const enemyHpPercent = Math.max(0, (enemy.currentHp / enemy.maxHp) * 100);
    const petEmoji = this.engine.petManager.getPetEmoji();

    // 敌方宠物emoji
    const enemyPetConfig = GameData.PET_TYPES[enemy.name.replace(/^(野生的|强大的|敏捷的|凶猛的|神秘的|勇猛的)/, '')] ||
      { emoji: '\u{1F43A}' };

    // 获取玩家技能
    const playerSkills = player.skills || [];

    area.innerHTML = `
      <div class="battle-arena">
        <div class="battle-pet">
          <div class="battle-emoji" id="enemy-pet-emoji">${enemyPetConfig.emoji || '\u{1F43A}'}</div>
          <div class="battle-name">${enemy.name}</div>
          <div style="font-size:12px;opacity:0.7;">HP: ${Math.max(0, Math.floor(enemy.currentHp))}/${enemy.maxHp}</div>
          <div class="battle-hp-bar">
            <div class="battle-hp-fill ${enemyHpPercent < 30 ? 'low' : ''}" style="width:${enemyHpPercent}%"></div>
          </div>
        </div>

        <div style="text-align:center;font-size:12px;color:#FFE66D;margin:4px 0;">第 ${battleState.turn} 回合</div>

        <div class="battle-log" id="battle-log">
          ${battleState.log.map(entry => `<div class="log-entry ${entry.who === 'player' ? 'log-player' : entry.who === 'enemy' ? 'log-enemy' : 'log-system'}">${entry.message}</div>`).join('')}
        </div>

        <div class="battle-pet">
          <div class="battle-emoji" id="player-pet-emoji">${petEmoji}</div>
          <div class="battle-name">${player.name}</div>
          <div style="font-size:12px;opacity:0.7;">HP: ${Math.max(0, Math.floor(player.currentHp))}/${player.maxHp}</div>
          <div class="battle-hp-bar">
            <div class="battle-hp-fill ${playerHpPercent < 30 ? 'low' : ''}" style="width:${playerHpPercent}%"></div>
          </div>
        </div>
      </div>

      <div class="battle-actions" id="battle-actions">
        <button class="battle-action-btn" data-battle-action="attack">
          <span class="ba-icon">\u2694\uFE0F</span>
          <span>攻击</span>
        </button>
        <button class="battle-action-btn" data-battle-action="skill">
          <span class="ba-icon">\u2728</span>
          <span>技能</span>
        </button>
        <button class="battle-action-btn" data-battle-action="defend">
          <span class="ba-icon">\u{1F6E1}\uFE0F</span>
          <span>防御</span>
        </button>
        <button class="battle-action-btn" data-battle-action="heal">
          <span class="ba-icon">\u{1F48A}</span>
          <span>恢复</span>
        </button>
      </div>

      <div class="skill-panel" id="skill-panel">
        <div style="font-size:13px;font-weight:600;color:#fff;margin-bottom:8px;">选择技能</div>
        ${playerSkills.map(sk => `
          <button class="skill-btn" data-skill-id="${sk.id}">
            <span class="skill-icon">\u2728</span>
            <div class="skill-info">
              <div class="skill-name">${sk.def ? sk.def.name : sk.id}</div>
              <div class="skill-desc">${sk.def ? sk.def.desc : ''}</div>
            </div>
          </button>
        `).join('')}
        <button class="skill-btn" data-skill-id="back" style="justify-content:center;">
          <span>\u{1F519} 返回</span>
        </button>
      </div>
    `;

    // 绑定战斗行动
    const actionsEl = document.getElementById('battle-actions');
    if (actionsEl) {
      actionsEl.addEventListener('click', (e) => {
        const btn = e.target.closest('.battle-action-btn');
        if (btn && this._battleActionEnabled) {
          const action = btn.dataset.battleAction;
          if (action === 'skill') {
            document.getElementById('skill-panel').classList.toggle('active');
          } else {
            this._executeBattleAction(action);
          }
        }
      });
    }

    // 绑定技能选择
    const skillPanel = document.getElementById('skill-panel');
    if (skillPanel) {
      skillPanel.addEventListener('click', (e) => {
        const btn = e.target.closest('.skill-btn');
        if (btn && this._battleActionEnabled) {
          const skillId = btn.dataset.skillId;
          if (skillId === 'back') {
            skillPanel.classList.remove('active');
          } else {
            this._executeBattleAction(skillId);
          }
        }
      });
    }

    // 滚动日志到底部
    const log = document.getElementById('battle-log');
    if (log) log.scrollTop = log.scrollHeight;
  }

  // 执行战斗行动
  _executeBattleAction(action) {
    this._battleActionEnabled = false;
    try {
      if (action === 'attack' || action === 'skill') this.engine.soundManager.battleAttack();
      else if (action === 'defend') this.engine.soundManager.click();
      else if (action === 'heal') this.engine.soundManager.rest();
    } catch(e) {}
    const result = this.engine.battleManager.playerAction(action);

    if (result.success) {
      // 添加日志
      if (result.actions) {
        result.actions.forEach(a => {
          if (a.message) {
            const bs = this.engine.battleManager.getBattleState();
            if (bs) bs.log.push(a);
          }
        });
      }

      // 动画效果
      const playerEmoji = document.getElementById('player-pet-emoji');
      const enemyEmoji = document.getElementById('enemy-pet-emoji');
      if (result.actions) {
        result.actions.forEach(a => {
          if (a.who === 'player' && a.type !== 'defend' && a.type !== 'heal') {
            if (enemyEmoji) { enemyEmoji.classList.add('shake'); setTimeout(() => enemyEmoji.classList.remove('shake'), 300); }
          }
          if (a.who === 'enemy' && a.type !== 'defend' && a.type !== 'heal' && a.type !== 'stunned') {
            if (playerEmoji) { playerEmoji.classList.add('flash-red'); setTimeout(() => playerEmoji.classList.remove('flash-red'), 400); }
          }
        });
      }

      // 检查对战是否结束
      if (result.result) {
        setTimeout(() => {
          this._handleBattleEnd(result);
        }, 800);
      } else {
        // 刷新对战界面
        setTimeout(() => {
          this._renderBattleArena(this.engine.battleManager.getBattleState());
          this._battleActionEnabled = true;
        }, 500);
      }
    } else {
      this.showToast(result.message, 'warning');
      this._battleActionEnabled = true;
    }
  }

  // 对战结束处理
  _handleBattleEnd(result) {
    const isWin = result.result === 'win';
    const rewards = result.rewards || {};

    const title = isWin ? '\u{1F389} 胜利！' : '\u{1F614} 失败';
    const content = `
      <div style="text-align:center;">
        <div style="font-size:48px;margin:12px 0;">${isWin ? '\u{1F3C6}' : '\u{1F480}'}</div>
        <div style="font-size:16px;font-weight:700;margin-bottom:8px;">${isWin ? '恭喜获胜！' : '再接再厉！'}</div>
        <div style="font-size:14px;color:var(--text-light);">
          金币 +${rewards.coins || 0}<br>
          经验 +${rewards.exp || 0}<br>
          ${isWin ? `积分 +${rewards.rankPoints || 0}` : `积分 ${rewards.rankPoints || 0}`}
        </div>
      </div>
    `;

    this.showModal(title, content, [
      { text: '返回', type: 'primary', action: () => {
        this._checkLevelUpAndEvolution();
        this.engine.saveGame();
        this.updateAll();
        // 返回对战模式选择页面
        const battleSelect = document.getElementById('battle-select');
        const battleArena = document.getElementById('battle-arena');
        if (battleSelect && battleArena) {
          battleSelect.classList.remove('hidden');
          battleArena.classList.add('hidden');
        }
      }}
    ]);
  }

  // 开始对战
  _handleStartBattle(mode) {
    const result = this.engine.battleManager.startBattle();
    if (result.success) {
      this.showToast(result.message, 'success');
      this.updateAll();
    } else {
      this.showToast(result.message, 'warning');
    }
  }

  // ==================== 商店页面更新 ====================

  _updateShopPage() {
    const state = this.engine.gameState.getState();

    // 货币栏
    const shopBar = document.getElementById('shop-player-bar');
    if (shopBar) {
      shopBar.innerHTML = `
        <span class="level-badge">\u{1F6D2} 商店</span>
        <div class="currencies">
          <span>\u{1FA99} ${state.player.coins}</span>
          <span>\u{1F48E} ${state.player.diamonds}</span>
        </div>
      `;
    }

    // 当前激活的标签
    const activeTab = document.querySelector('#shop-tabs .tab-item.active');
    if (activeTab) {
      this._updateShopTab(activeTab.dataset.tab);
    }
  }

  _updateShopTab(tab) {
    const itemsPanel = document.getElementById('shop-items-panel');
    const decosPanel = document.getElementById('shop-decorations-panel');
    const rarePanel = document.getElementById('shop-rare-pets-panel');

    itemsPanel.classList.toggle('hidden', tab !== 'items');
    decosPanel.classList.toggle('hidden', tab !== 'decorations');
    rarePanel.classList.toggle('hidden', tab !== 'rare-pets');

    if (tab === 'items') this._renderShopItems(itemsPanel);
    else if (tab === 'decorations') this._renderShopDecorations(decosPanel);
    else if (tab === 'rare-pets') this._renderRarePets(rarePanel);
  }

  // 渲染商店道具
  _renderShopItems(container) {
    if (!container) return;

    const shopItems = this.engine.shopManager.getShopItems();
    const inventory = this.engine.gameState.state.inventory.items;

    // 统计背包中各道具数量
    const itemCounts = {};
    inventory.forEach(item => {
      itemCounts[item.id] = (itemCounts[item.id] || 0) + 1;
    });

    container.innerHTML = `<div class="grid-2">${shopItems.map(item => {
      const count = itemCounts[item.id] || 0;
      const priceText = item.currency === 'diamonds' ? `\u{1F48E}${item.price}` : `\u{1FA99}${item.price}`;
      const canBuy = item.canAfford;
      return `
        <div class="shop-item">
          <div class="item-icon">${item.icon}</div>
          <div class="item-name">${item.name}</div>
          <div class="item-desc">${item.desc}</div>
          <div class="item-price">${priceText}</div>
          ${count > 0 ? `<div class="item-count">背包: x${count}</div>` : ''}
          <button class="btn btn-small ${canBuy ? 'btn-primary' : 'btn-outline'}" data-action="buy" data-item-id="${item.id}" ${canBuy ? '' : 'disabled'}>
            购买
          </button>
        </div>
      `;
    }).join('')}</div>`;
  }

  // 渲染商店装饰
  _renderShopDecorations(container) {
    if (!container) return;

    const ownedDecos = this.engine.gameState.state.inventory.decorations.map(d => d.id);
    const slots = ['head', 'body', 'accessory', 'background'];
    const slotNames = { head: '头饰', body: '身体', accessory: '配饰', background: '背景' };

    let html = '';
    slots.forEach(slot => {
      const slotDecos = Object.entries(GameData.DECORATIONS).filter(([k, v]) => v.type === slot);
      html += `<div style="font-size:13px;font-weight:700;margin:12px 0 8px;">${slotNames[slot]}</div>`;
      html += `<div class="grid-2">`;
      slotDecos.forEach(([id, deco]) => {
        const owned = ownedDecos.includes(id);
        const equipped = this.engine.gameState.state.pet.decorations[slot] === id;
        const priceText = deco.currency === 'diamonds' ? `\u{1F48E}${deco.price}` : `\u{1FA99}${deco.price}`;
        const canAfford = this.engine.shopManager.canAfford(deco.price, deco.currency);
        const rarityClass = `rarity-${deco.rarity}`;

        html += `
          <div class="shop-item">
            <div class="item-icon">${deco.icon}</div>
            <div class="item-name">${deco.name}</div>
            <span class="rarity-tag ${rarityClass}" style="font-size:10px;">${GameData.RARITY_NAMES[deco.rarity]}</span>
            ${equipped ? '<div style="font-size:11px;color:var(--success);margin:4px 0;">已装备</div>' :
              owned ? `<button class="btn btn-small btn-secondary mt-8" data-action="equip-deco" data-deco-id="${id}">装备</button>` :
              `<div class="item-price">${priceText}</div>
               <button class="btn btn-small ${canAfford ? 'btn-primary' : 'btn-outline'}" data-action="buy-deco" data-deco-id="${id}" ${canAfford ? '' : 'disabled'}>购买</button>`
            }
          </div>
        `;
      });
      html += `</div>`;
    });

    container.innerHTML = html;
  }

  // 渲染稀有宠物
  _renderRarePets(container) {
    if (!container) return;

    const collection = this.engine.rarePetManager.getCollectionProgress();

    container.innerHTML = `
      <div class="card text-center mb-12" style="background:linear-gradient(135deg,#FFF9E6,#FFF0F0);">
        <div style="font-size:14px;font-weight:700;">宠物收集进度</div>
        <div style="font-size:24px;font-weight:900;color:var(--primary);margin-top:4px;">${collection.owned}/${collection.total}</div>
      </div>
      <div class="grid-2">
        ${Object.entries(collection.rarePets).map(([id, pet]) => {
          const rarityClass = `rarity-${pet.rarity}`;
          return `
            <div class="shop-item">
              <div class="item-icon">${pet.emoji}</div>
              <div class="item-name">${pet.name}</div>
              <span class="rarity-tag ${rarityClass}" style="font-size:10px;">${GameData.RARITY_NAMES[pet.rarity]}</span>
              <div class="item-desc" style="margin-top:4px;">${pet.unlockCondition}</div>
              ${pet.owned ?
                '<div style="font-size:12px;color:var(--success);font-weight:600;margin-top:4px;">\u2713 已拥有</div>' :
                pet.canUnlock ?
                  `<button class="btn btn-small btn-primary mt-8" data-action="unlock-pet" data-pet-id="${id}">解锁</button>` :
                  '<div style="font-size:12px;color:var(--text-light);margin-top:4px;">条件未满足</div>'
              }
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // 购买道具
  _handleBuyItem(itemId) {
    const itemDef = GameData.SHOP_ITEMS[itemId];
    const priceText = itemDef.currency === 'diamonds' ? `${itemDef.price}钻石` : `${itemDef.price}金币`;
    this.showConfirm('确认购买', `确定要花费${priceText}购买「${itemDef.name}」吗？`, () => {
      const result = this.engine.shopManager.buyItem(itemId);
      this.showToast(result.message, result.success ? 'success' : 'error');
      if (result.success) {
        this.engine.achievementManager.checkAchievements();
      }
      this.engine.saveGame();
      this.updateAll();
    });
  }

  // 使用道具
  _handleUseItem(itemId) {
    const itemDef = GameData.SHOP_ITEMS[itemId];
    this.showConfirm('使用道具', `确定要使用「${itemDef.name}」吗？${itemDef.desc}`, () => {
      const result = this.engine.shopManager.useItem(itemId);
      this.showToast(result.message, result.success ? 'success' : 'error');
      if (result.success) {
        this._checkLevelUpAndEvolution();
      }
      this.engine.saveGame();
      this.updateAll();
    });
  }

  // 购买装饰
  _handleBuyDecoration(decoId) {
    const decoDef = GameData.DECORATIONS[decoId];
    const priceText = decoDef.currency === 'diamonds' ? `${decoDef.price}钻石` : `${decoDef.price}金币`;
    this.showConfirm('确认购买', `确定要花费${priceText}购买装饰「${decoDef.name}」吗？`, () => {
      const result = this.engine.shopManager.buyDecoration(decoId);
      this.showToast(result.message, result.success ? 'success' : 'error');
      this.engine.saveGame();
      this.updateAll();
    });
  }

  // 装备装饰
  _handleEquipDecoration(decoId) {
    const decoDef = GameData.DECORATIONS[decoId];
    const result = this.engine.decorationManager.equipDecoration(decoId, decoDef.type);
    this.showToast(result.message, result.success ? 'success' : 'error');
    this.engine.saveGame();
    this.updateAll();
  }

  // 解锁稀有宠物
  _handleUnlockPet(petId) {
    const rarePet = GameData.RARE_PETS[petId];
    this.showConfirm('解锁宠物', `确定要解锁稀有宠物「${rarePet.name}」吗？`, () => {
      const result = this.engine.rarePetManager.unlockPet(petId);
      this.showToast(result.message, result.success ? 'success' : 'error');
      if (result.success) {
        this.engine.achievementManager.checkAchievements();
      }
      this.engine.saveGame();
      this.updateAll();
    });
  }

  // ==================== 成就页面更新 ====================

  _updateAchievementsPage() {
    const allAch = this.engine.achievementManager.getAllAchievements();
    const unlocked = allAch.filter(a => a.unlocked).length;
    const total = allAch.length;
    const percent = total > 0 ? Math.floor((unlocked / total) * 100) : 0;

    // 进度
    const progressText = document.getElementById('ach-progress-text');
    if (progressText) {
      progressText.textContent = `成就进度 ${unlocked}/${total}`;
    }
    const progressBar = document.getElementById('ach-progress-bar');
    if (progressBar) {
      progressBar.style.width = `${percent}%`;
    }

    // 当前标签
    const activeTab = document.querySelector('#ach-tabs .tab-item.active');
    if (activeTab) {
      this._updateAchievementList(activeTab.dataset.tab);
    }

    // 统计面板
    this._updateAchievementStats();
  }

  _updateAchievementList(category) {
    const list = document.getElementById('ach-list');
    if (!list) return;

    const allAch = this.engine.achievementManager.getAllAchievements();
    const filtered = category === 'all' ? allAch : allAch.filter(a => a.category === category);

    if (filtered.length === 0) {
      list.innerHTML = '<div style="text-align:center;color:var(--text-light);padding:20px;">暂无成就</div>';
      return;
    }

    list.innerHTML = filtered.map(ach => {
      const rewardText = [];
      if (ach.reward && ach.reward.coins) rewardText.push(`\u{1FA99}${ach.reward.coins}`);
      if (ach.reward && ach.reward.diamonds) rewardText.push(`\u{1F48E}${ach.reward.diamonds}`);
      if (ach.reward && ach.reward.exp) rewardText.push(`EXP${ach.reward.exp}`);

      return `
        <div class="achievement-card ${ach.unlocked ? 'unlocked' : 'locked'}">
          <span class="ach-icon">${ach.unlocked ? '\u{1F3C6}' : '\u{1F512}'}</span>
          <div class="ach-info">
            <div class="ach-name">${ach.name}</div>
            <div class="ach-desc">${ach.desc}</div>
            ${ach.unlocked ? `<div class="ach-reward">奖励: ${rewardText.join(' ')}</div>` :
              `<div class="ach-reward" style="color:var(--text-light);">进度: ${ach.progress.current}/${ach.progress.target} (${ach.percentage}%)</div>`
            }
          </div>
        </div>
      `;
    }).join('');
  }

  _updateAchievementStats() {
    const grid = document.getElementById('ach-stats-grid');
    if (!grid) return;

    const state = this.engine.gameState.getState();
    const studyStats = this.engine.taskManager.getStudyStats();

    grid.innerHTML = `
      <div class="stat-box">
        <div class="stat-value">${studyStats.totalHours}h</div>
        <div class="stat-name">总学习时长</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${studyStats.tasksCompleted}</div>
        <div class="stat-name">总完成任务</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${studyStats.maxStreak}</div>
        <div class="stat-name">最高连击</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${state.pet.level}</div>
        <div class="stat-name">宠物等级</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${state.battle.wins}</div>
        <div class="stat-name">对战胜场</div>
      </div>
      <div class="stat-box">
        <div class="stat-value">${state.inventory.pets.length}</div>
        <div class="stat-name">拥有宠物</div>
      </div>
    `;
  }

  // ==================== 日记页面 ====================

  _createDiaryPage() {
    const page = this._createPage('diary');
    page.innerHTML = `
      <div style="text-align:center;margin-bottom:16px;">
        <div style="font-size:22px;font-weight:800;">📓 宠物日记</div>
        <div style="font-size:13px;color:var(--text-light);margin-top:4px;">看看宠物今天写了什么</div>
      </div>
      <div id="diary-pet-info" class="card" style="text-align:center;margin-bottom:12px;"></div>
      <div id="diary-list" style="max-height:calc(100vh - 320px);overflow-y:auto;padding-bottom:60px;"></div>
    `;
    return page;
  }

  // ==================== 成就墙页面更新 ====================

  _updateAchievementWallPage() {
    // 进度
    const progressEl = document.getElementById('achievement-wall-progress');
    if (progressEl) {
      const allAchievements = { ...GameData.ACHIEVEMENTS, ...GameData.MINI_GAME_ACHIEVEMENTS };
      const total = Object.keys(allAchievements).length;
      const unlocked = this.engine.gameState.state.achievements.unlocked.length;
      const percent = total > 0 ? Math.round((unlocked / total) * 100) : 0;
      progressEl.innerHTML = `
        <div style="font-size:28px;font-weight:800;color:var(--primary);">${unlocked}/${total}</div>
        <div style="font-size:13px;color:var(--text-light);margin:4px 0 8px;">已解锁成就</div>
        <div class="progress-bar" style="height:8px;border-radius:4px;">
          <div class="progress-fill" style="width:${percent}%;background:linear-gradient(90deg,#FF6B6B,#FFE66D);border-radius:4px;"></div>
        </div>
        <div style="font-size:12px;color:var(--text-light);margin-top:4px;">${percent}%</div>
      `;
    }
    
    // 成就网格
    const grid = document.getElementById('achievement-wall-grid');
    if (grid) {
      const allAchievements = { ...GameData.ACHIEVEMENTS, ...GameData.MINI_GAME_ACHIEVEMENTS };
      const unlockedList = this.engine.gameState.state.achievements.unlocked;
      const filter = this._achievementWallFilter || 'all';
      
      const categoryIcons = { study: '📚', pet: '🐾', special: '⭐', mini_game: '🎮' };
      const categoryColors = { study: '#4ECDC4', pet: '#FF6B6B', special: '#FFE66D', mini_game: '#A8E6CF' };
      
      const entries = Object.entries(allAchievements)
        .filter(([id, a]) => filter === 'all' || a.category === filter);
      
      grid.innerHTML = entries.map(([id, a]) => {
        const isUnlocked = unlockedList.includes(id);
        const catIcon = categoryIcons[a.category] || '⭐';
        const catColor = categoryColors[a.category] || '#999';
        
        if (isUnlocked) {
          return `
            <div class="aw-card unlocked" style="background:linear-gradient(135deg,#fff9f9,#fff);border:2px solid ${catColor};border-radius:12px;padding:14px;position:relative;overflow:hidden;">
              <div style="position:absolute;top:6px;right:6px;font-size:10px;background:${catColor};color:white;padding:2px 6px;border-radius:8px;">${catIcon}</div>
              <div style="font-size:32px;text-align:center;margin:8px 0;">${this._getAchievementIcon(id)}</div>
              <div style="font-size:13px;font-weight:700;text-align:center;color:var(--text);">${a.name}</div>
              <div style="font-size:11px;color:var(--text-light);text-align:center;margin-top:4px;">${a.desc}</div>
              <div style="font-size:10px;color:var(--primary);text-align:center;margin-top:6px;">🪙${a.reward.coins || 0} ⭐${a.reward.exp || 0}${a.reward.diamonds ? ' 💎'+a.reward.diamonds : ''}</div>
              <div style="position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,${catColor},transparent);"></div>
            </div>
          `;
        } else {
          return `
            <div class="aw-card locked" style="background:#f5f5f5;border:2px solid #e0e0e0;border-radius:12px;padding:14px;opacity:0.6;">
              <div style="font-size:32px;text-align:center;margin:8px 0;filter:grayscale(1);">🔒</div>
              <div style="font-size:13px;font-weight:700;text-align:center;color:#bbb;">???</div>
              <div style="font-size:11px;color:#ccc;text-align:center;margin-top:4px;">${a.desc}</div>
              <div style="font-size:10px;color:#ccc;text-align:center;margin-top:6px;">🪙${a.reward.coins || 0} ⭐${a.reward.exp || 0}</div>
            </div>
          `;
        }
      }).join('');
    }
  }

  // 获取成就图标
  _getAchievementIcon(id) {
  const icons = {
    first_task: '📖', study_10: '📝', study_50: '🎓', study_hours: '⏰', perfect_5: '💯',
    first_evolution: '✨', max_intimacy: '💕', level_30: '🌟', level_50: '👑', all_skills: '🔮',
    streak_7: '🔥', streak_30: '🌈', battle_win_10: '⚔️', collector: '📦',
    mini_game_first: '🎮', mini_game_10: '🕹️', mini_game_50: '🏅',
    memory_first: '🃏', memory_perfect: '🧠', memory_hard_win: '💎',
    math_first: '🧮', math_speed: '⚡', math_hard_win: '💎',
    minigame_rich: '💰'
  };
  return icons[id] || '🏆';
}

  // ==================== 日记页面更新 ====================

  _updateDiaryPage() {
    // 宠物信息
    const petInfo = document.getElementById('diary-pet-info');
    if (petInfo) {
      const pet = this.engine.gameState.state.pet;
      const petType = GameData.PET_TYPES[pet.type];
      const emoji = petType ? petType.emoji || '🐾' : '🐾';
      petInfo.innerHTML = `
        <div style="font-size:28px;">${emoji}</div>
        <div style="font-size:14px;font-weight:700;">${pet.nickname || pet.name} 的日记</div>
        <div style="font-size:12px;color:var(--text-light);">Lv.${pet.level} | 共 ${this.engine.diaryManager.getStats().totalEntries} 篇日记</div>
      `;
    }

    // 日记列表
    const list = document.getElementById('diary-list');
    if (list) {
      const entries = this.engine.diaryManager.getEntries(30);
      if (entries.length === 0) {
        list.innerHTML = `
          <div style="text-align:center;padding:40px 20px;color:var(--text-light);">
            <div style="font-size:40px;margin-bottom:10px;">📝</div>
            <div>还没有日记</div>
            <div style="font-size:12px;margin-top:4px;">开始学习或和宠物互动，宠物就会写日记啦~</div>
          </div>
        `;
        return;
      }

      const typeIcons = {
        study_complete: '📚', study_multiple: '📚', fed: '🍖', played: '🎮',
        petted: '✋', trained: '💪', battle_win: '⚔️', battle_lose: '💔',
        level_up: '⬆️', evolution: '✨', minigame: '🎮', idle: '😴',
        streak: '🔥', new_day: '🌅'
      };

      list.innerHTML = entries.map(entry => `
        <div class="diary-entry">
          <div class="diary-header">
            <span class="diary-type-icon">${typeIcons[entry.type] || '📝'}</span>
            <span class="diary-date">${entry.date}</span>
            <span class="diary-mood">${entry.mood}</span>
          </div>
          <div class="diary-content">${entry.content}</div>
          <div class="diary-pet-info">${entry.petName} · Lv.${entry.petLevel}</div>
        </div>
      `).join('');
    }
  }

  // ==================== 白噪音面板更新 ====================

  _updateNoiseGrid() {
    const grid = document.getElementById('noise-grid');
    if (!grid) return;
    
    const types = this.engine.whiteNoiseManager.getAvailableTypes();
    const state = this.engine.whiteNoiseManager.getState();
    
    grid.innerHTML = Object.entries(types).map(([key, type]) => `
      <div class="noise-btn ${state.currentType === key ? 'active' : ''}" data-noise="${key}">
        <div class="noise-icon">${type.icon}</div>
        <div class="noise-name">${type.name}</div>
      </div>
    `).join('');
    
    // 停止按钮
    const stopBtn = document.getElementById('btn-stop-noise');
    if (stopBtn) {
      stopBtn.style.display = state.isPlaying ? 'block' : 'none';
    }
    
    // 音量区域
    const volArea = document.getElementById('noise-volume-area');
    if (volArea) {
      volArea.style.display = state.isPlaying ? 'flex' : 'none';
    }
  }

  // ==================== 小游戏页面更新 ====================

  _updateMiniGamePage() {
    // 统计
    const statsEl = document.getElementById('minigame-stats');
    if (statsEl) {
      const stats = this.engine.miniGameManager.getStats();
      statsEl.innerHTML = `
        <div>
          <div style="font-size:24px;font-weight:800;color:var(--primary);">${stats.totalPlayed}</div>
          <div style="font-size:11px;color:var(--text-light);">总场次</div>
        </div>
        <div>
          <div style="font-size:24px;font-weight:800;color:#4ECDC4;">${stats.totalCoinsEarned}</div>
          <div style="font-size:11px;color:var(--text-light);">赚取金币</div>
        </div>
        <div>
          <div style="font-size:24px;font-weight:800;color:#FFE66D;">${stats.totalExpEarned}</div>
          <div style="font-size:11px;color:var(--text-light);">赚取经验</div>
        </div>
      `;
    }
    
    // 难度选择按钮
    const memDiff = document.getElementById('memory-difficulty');
    if (memDiff) {
      const memDef = GameData.MINI_GAMES.memory;
      memDiff.innerHTML = Object.entries(memDef.difficulty).map(([key, diff]) => `
        <div class="difficulty-btn" data-game="memory" data-diff="${key}">
          <div class="diff-icon">${key === 'easy' ? '🟢' : key === 'normal' ? '🟡' : '🔴'}</div>
          <div class="diff-name">${key === 'easy' ? '简单' : key === 'normal' ? '普通' : '困难'}</div>
          <div class="diff-reward">${diff.pairs}对 | ${diff.reward.coins}🪙</div>
        </div>
      `).join('');
    }
    
    const mathDiff = document.getElementById('math-difficulty');
    if (mathDiff) {
      const mathDef = GameData.MINI_GAMES.math;
      mathDiff.innerHTML = Object.entries(mathDef.difficulty).map(([key, diff]) => `
        <div class="difficulty-btn" data-game="math" data-diff="${key}">
          <div class="diff-icon">${key === 'easy' ? '🟢' : key === 'normal' ? '🟡' : '🔴'}</div>
          <div class="diff-name">${key === 'easy' ? '简单' : key === 'normal' ? '普通' : '困难'}</div>
          <div class="diff-reward">${diff.count}题 | ${diff.reward.coins}🪙</div>
        </div>
      `).join('');
    }
  }

  // ==================== 更多页面更新 ====================

  _updateMorePage() {
    this._updateCheckinPanel();
    this._updateDailyTasks();
    this._updateDailyChallenge();
    this._updatePetDetail();
    this._updateInventory();
    this._updateDecoManage();
    this._updatePetSwitch();
    this._updateSettings();
  }

  // 签到面板
  _updateCheckinPanel() {
    const panel = document.getElementById('checkin-panel');
    if (!panel) return;

    const daily = this.engine.gameState.state.daily;
    const today = new Date().toDateString();
    const checkedToday = daily.lastCheckin === today;
    const streak = this.engine.gameState.state.player.dailyStreak;

    let gridHtml = '';
    for (let i = 1; i <= 7; i++) {
      const reward = GameData.DAILY_CHECKIN_REWARDS[i - 1];
      const isChecked = i <= daily.checkinDay;
      const isToday = !checkedToday && i === (daily.checkinDay % 7) + 1;
      gridHtml += `
        <div class="checkin-day ${isChecked ? 'checked' : ''} ${isToday ? 'today' : ''}">
          <div class="day-num">${isChecked ? '\u2713' : i}</div>
          <div class="day-reward">${reward.coins}\u{1FA99}</div>
        </div>
      `;
    }

    panel.innerHTML = `
      <div style="font-size:14px;font-weight:700;margin-bottom:4px;">每日签到</div>
      <div style="font-size:12px;color:var(--text-light);margin-bottom:8px;">连续签到 ${streak} 天</div>
      <div class="checkin-grid">${gridHtml}</div>
      <button class="btn btn-primary btn-block btn-small" id="btn-checkin" ${checkedToday ? 'disabled' : ''}>
        ${checkedToday ? '今日已签到' : '立即签到'}
      </button>
    `;
  }

  // 签到处理
  _handleCheckin() {
    const result = this.engine.dailyManager.checkin();
    if (result.success) {
      try { this.engine.soundManager.checkin(); } catch(e) {}
      const rewardText = [];
      if (result.reward.coins) rewardText.push(`金币+${result.reward.coins}`);
      if (result.reward.diamonds) rewardText.push(`钻石+${result.reward.diamonds}`);
      if (result.reward.exp) rewardText.push(`经验+${result.reward.exp}`);
      this.showToast(`签到成功！第${result.day}天 - ${rewardText.join(', ')}`, 'success');
      this._checkLevelUpAndEvolution();
    } else {
      this.showToast(result.message, 'info');
    }
    this.engine.saveGame();
    this.updateAll();
  }

  // 每日任务
  _updateDailyTasks() {
    const list = document.getElementById('daily-tasks-list');
    if (!list) return;

    const tasks = this.engine.dailyManager.getDailyTasks();
    list.innerHTML = tasks.map(task => `
      <div class="daily-task-item">
        <div class="dt-check ${task.completed ? 'done' : ''}">${task.completed ? '\u2713' : ''}</div>
        <div class="dt-info">
          <div class="dt-name">${task.name}</div>
          <div class="dt-desc">${task.desc}</div>
        </div>
        <div style="font-size:11px;color:var(--text-light);">${task.reward}</div>
      </div>
    `).join('');
  }

  // 每日挑战
  _updateDailyChallenge() {
    const el = document.getElementById('daily-challenge');
    if (!el) return;

    const daily = this.engine.gameState.state.daily;
    const challenges = {
      study_time: `今日学习${daily.challengeTarget}分钟`,
      tasks: `今日完成${daily.challengeTarget}个任务`,
      pet_care: `与宠物互动${daily.challengeTarget}次`,
      coins: `今日获得${daily.challengeTarget}金币`
    };
    const desc = challenges[daily.challengeType] || '完成每日挑战';
    const progress = daily.challengeProgress;
    const target = daily.challengeTarget;
    const percent = target > 0 ? Math.min(100, Math.floor((progress / target) * 100)) : 0;

    el.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <span style="font-size:13px;font-weight:600;">${desc}</span>
        <span style="font-size:12px;${daily.challengeCompleted ? 'color:var(--success);' : ''}">${daily.challengeCompleted ? '\u2713 已完成' : `${progress}/${target}`}</span>
      </div>
      <div class="progress-bar">
        <div class="progress-fill" style="width:${percent}%;background:${daily.challengeCompleted ? 'var(--success)' : 'var(--secondary)'}"></div>
      </div>
      <div style="font-size:11px;color:var(--text-light);margin-top:4px;">奖励: 金币+50, 钻石+2, 经验+80</div>
    `;
  }

  // 宠物详情
  _updatePetDetail() {
    const panel = document.getElementById('pet-detail-panel');
    if (!panel) return;

    const pet = this.engine.gameState.state.pet;
    const stats = this.engine.petManager.getStats();
    const evoStage = this.engine.petManager.getEvolutionStage();
    const petEmoji = this.engine.petManager.getPetEmoji();

    // 技能列表
    const skills = pet.skills || [];
    const allSkillIds = GameData.getPetSkillIds(pet.type);
    const unlockedSkillIds = skills.map(s => s.id);

    const skillsHtml = skills.map(sk => {
      const def = GameData.SKILLS[sk.id];
      return `
        <div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border);font-size:12px;">
          <span>\u2728</span>
          <span style="flex:1;font-weight:600;">${def ? def.name : sk.id}</span>
          <span style="color:var(--text-light);">Lv.${sk.level}</span>
          <button class="btn btn-small btn-outline" data-action="upgrade-skill" data-skill-id="${sk.id}" style="padding:3px 8px;font-size:10px;">
            升级(${50 * sk.level}\u{1FA99})
          </button>
        </div>
      `;
    }).join('');

    const lockedSkillsHtml = allSkillIds
      .filter(id => !unlockedSkillIds.includes(id))
      .map(id => {
        const def = GameData.SKILLS[id];
        const canUnlock = pet.level >= def.unlockLevel;
        return `
          <div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--border);font-size:12px;opacity:${canUnlock ? 1 : 0.5};">
            <span>\u{1F512}</span>
            <span style="flex:1;">${def.name}</span>
            <span style="font-size:10px;color:var(--text-light);">Lv.${def.unlockLevel}解锁</span>
            ${canUnlock ? `<button class="btn btn-small btn-primary" data-action="unlock-skill" data-skill-id="${id}" style="padding:3px 8px;font-size:10px;">解锁</button>` : ''}
          </div>
        `;
      }).join('');

    panel.innerHTML = `
      <div style="text-align:center;margin-bottom:12px;">
        <span style="font-size:40px;">${petEmoji}</span>
        <div style="font-size:14px;font-weight:700;margin-top:4px;">${pet.nickname || pet.name}</div>
        <div style="font-size:12px;color:var(--text-light);">${evoStage.name} | 亲密度: ${Math.floor(pet.intimacy)}</div>
      </div>
      <div class="pet-detail-stats mb-12">
        <div class="pet-stat-item"><span class="ps-icon">\u2694\uFE0F</span>攻击<span class="ps-val">${stats.attack}</span></div>
        <div class="pet-stat-item"><span class="ps-icon">\u{1F6E1}\uFE0F</span>防御<span class="ps-val">${stats.defense}</span></div>
        <div class="pet-stat-item"><span class="ps-icon">\u{1F4A8}</span>速度<span class="ps-val">${stats.speed}</span></div>
        <div class="pet-stat-item"><span class="ps-icon">\u2764\uFE0F</span>HP<span class="ps-val">${stats.hp}</span></div>
      </div>
      <div style="font-size:13px;font-weight:700;margin-bottom:4px;">技能列表</div>
      ${skillsHtml || '<div style="font-size:12px;color:var(--text-light);padding:8px 0;">暂无技能</div>'}
      ${lockedSkillsHtml ? '<div style="font-size:12px;font-weight:600;color:var(--text-light);margin-top:8px;">未解锁</div>' + lockedSkillsHtml : ''}
    `;

    // 绑定技能按钮事件
    panel.querySelectorAll('[data-action="upgrade-skill"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const skillId = btn.dataset.skillId;
        const def = GameData.SKILLS[skillId];
        const cost = 50 * (this.engine.gameState.state.pet.skills.find(s => s.id === skillId)?.level || 1);
        this.showConfirm('升级技能', `确定花费${cost}金币升级「${def.name}」吗？`, () => {
          const result = this.engine.petManager.upgradeSkill(skillId);
          this.showToast(result.message, result.success ? 'success' : 'error');
          this.engine.saveGame();
          this.updateAll();
        });
      });
    });

    panel.querySelectorAll('[data-action="unlock-skill"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const skillId = btn.dataset.skillId;
        const def = GameData.SKILLS[skillId];
        this.showConfirm('解锁技能', `确定解锁「${def.name}」吗？${def.desc}`, () => {
          const result = this.engine.petManager.unlockSkill(skillId);
          this.showToast(result.message, result.success ? 'success' : 'error');
          this.engine.saveGame();
          this.updateAll();
        });
      });
    });
  }

  // 背包
  _updateInventory() {
    const panel = document.getElementById('inventory-panel');
    if (!panel) return;

    const inventory = this.engine.shopManager.getPlayerInventory();

    if (inventory.items.length === 0) {
      panel.innerHTML = '<div style="text-align:center;color:var(--text-light);font-size:13px;padding:12px;">背包是空的</div>';
      return;
    }

    // 按ID分组统计数量
    const grouped = {};
    inventory.items.forEach(item => {
      if (!grouped[item.id]) {
        grouped[item.id] = { ...item, count: 0 };
      }
      grouped[item.id].count++;
    });

    panel.innerHTML = Object.values(grouped).map(item => `
      <div class="inventory-item">
        <span class="inv-icon">${item.icon || '\u{1F4E6}'}</span>
        <div class="inv-info">
          <div class="inv-name">${item.name}</div>
          <div class="inv-desc">${item.desc}</div>
        </div>
        <span class="inv-count">x${item.count}</span>
        <button class="btn btn-small btn-primary" data-action="use-inv" data-item-id="${item.id}">使用</button>
      </div>
    `).join('');
  }

  // 装饰管理
  _updateDecoManage() {
    const panel = document.getElementById('deco-manage-panel');
    if (!panel) return;

    const equipped = this.engine.decorationManager.getEquippedDecorations();
    const slotNames = { head: '头饰', body: '身体', accessory: '配饰', background: '背景' };

    panel.innerHTML = Object.entries(slotNames).map(([slot, name]) => {
      const deco = equipped[slot];
      if (deco) {
        return `
          <div class="deco-slot">
            <span class="slot-label">${name}</span>
            <span class="slot-icon">${deco.icon}</span>
            <span class="slot-name">${deco.name}</span>
            <button class="btn btn-small btn-outline" data-action="unequip" data-slot="${slot}">卸下</button>
          </div>
        `;
      } else {
        return `
          <div class="deco-slot">
            <span class="slot-label">${name}</span>
            <span class="slot-icon" style="opacity:0.3;">-</span>
            <span class="slot-name" style="color:var(--text-light);">未装备</span>
          </div>
        `;
      }
    }).join('');
  }

  // 卸下装饰
  _handleUnequipDecoration(slot) {
    const result = this.engine.decorationManager.unequipDecoration(slot);
    this.showToast(result.message, result.success ? 'success' : 'error');
    this.engine.saveGame();
    this.updateAll();
  }

  // 宠物切换
  _updatePetSwitch() {
    const list = document.getElementById('pet-switch-list');
    if (!list) return;

    const ownedPets = this.engine.rarePetManager.getOwnedPets();
    const activePet = this.engine.rarePetManager.getActivePet();

    if (ownedPets.length <= 1) {
      list.innerHTML = '<div style="font-size:13px;color:var(--text-light);padding:8px;">只有一只宠物，无法切换</div>';
      return;
    }

    list.innerHTML = ownedPets.map(pet => {
      const isActive = pet.type === activePet.type;
      const petDef = GameData.PET_TYPES[pet.type] || GameData.RARE_PETS[pet.type] || {};
      return `
        <div class="inventory-item" style="${isActive ? 'background:#FFF0F0;border-radius:8px;' : ''}">
          <span style="font-size:28px;">${petDef.emoji || '\u{1F43E}'}</span>
          <div class="inv-info">
            <div class="inv-name">${pet.nickname || pet.name} ${isActive ? '(使用中)' : ''}</div>
            <div class="inv-desc">Lv.${pet.level} | ${petDef.trait || ''}</div>
          </div>
          ${!isActive ? `<button class="btn btn-small btn-secondary" data-action="switch-pet" data-pet-id="${pet.type}">切换</button>` : ''}
        </div>
      `;
    }).join('');
  }

  // 切换宠物
  _handleSwitchPet(petId) {
    this.showConfirm('切换宠物', '切换宠物后，当前宠物的状态将被保留，确定要切换吗？', () => {
      const result = this.engine.rarePetManager.switchPet(petId);
      this.showToast(result.message, result.success ? 'success' : 'error');
      this.engine.saveGame();
      this.updateAll();
    });
  }

  // 设置
  _updateSettings() {
    const panel = document.getElementById('settings-panel');
    if (!panel) return;

    const settings = this.engine.gameState.state.settings;

    panel.innerHTML = `
      <div class="setting-item">
        <div>
          <div class="setting-label">音效</div>
          <div class="setting-desc">开启/关闭游戏音效</div>
        </div>
        <div class="toggle-switch ${settings.soundEnabled ? 'on' : ''}" id="toggle-sound"></div>
      </div>
      <div class="setting-item">
        <div>
          <div class="setting-label">通知</div>
          <div class="setting-desc">开启/关闭游戏通知</div>
        </div>
        <div class="toggle-switch ${settings.notificationsEnabled ? 'on' : ''}" id="toggle-notification"></div>
      </div>
      <div class="setting-item">
        <div>
          <div class="setting-label" style="color:var(--danger);">重置游戏</div>
          <div class="setting-desc">清除所有游戏数据，不可恢复</div>
        </div>
        <button class="btn btn-danger btn-small" id="btn-reset-game">重置</button>
      </div>
    `;

    // 绑定开关
    const soundToggle = document.getElementById('toggle-sound');
    if (soundToggle) {
      soundToggle.addEventListener('click', () => {
        settings.soundEnabled = !settings.soundEnabled;
        soundToggle.classList.toggle('on', settings.soundEnabled);
        this.engine.soundManager.setEnabled(settings.soundEnabled);
        this.engine.saveGame();
      });
    }

    const notifToggle = document.getElementById('toggle-notification');
    if (notifToggle) {
      notifToggle.addEventListener('click', () => {
        settings.notificationsEnabled = !settings.notificationsEnabled;
        notifToggle.classList.toggle('on', settings.notificationsEnabled);
        this.engine.saveGame();
      });
    }

    const resetBtn = document.getElementById('btn-reset-game');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.showConfirm('重置游戏', '此操作将清除所有游戏数据且不可恢复！确定要重置吗？', () => {
          this.engine.gameState.reset();
          this.engine.destroy();
          this.engine.init();
          this.showPage('newgame');
          this.showToast('游戏已重置', 'info');
        });
      });
    }
  }

  // 导出存档
  _handleExportSave() {
    const saveStr = this.engine.gameState.exportSave();
    if (saveStr) {
      // 创建下载
      const blob = new Blob([saveStr], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `virtual_pet_save_${new Date().toISOString().slice(0, 10)}.txt`;
      a.click();
      URL.revokeObjectURL(url);
      this.showToast('存档已导出', 'success');
    } else {
      this.showToast('导出失败', 'error');
    }
  }

  // 导入存档
  _handleImportSave() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.txt,.json';
    input.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const content = ev.target.result.trim();
        this.showConfirm('导入存档', '导入存档将覆盖当前游戏数据，确定要继续吗？', () => {
          const result = this.engine.gameState.importSave(content);
          if (result) {
            this.showToast('存档导入成功！', 'success');
            this.engine.loadGame();
            this.showPage('home');
          } else {
            this.showToast('存档导入失败，文件格式不正确', 'error');
          }
        });
      };
      reader.readAsText(file);
    });
    input.click();
  }

  // ==================== 新游戏页面初始化 ====================

  _initNewGamePage() {
    const grid = document.getElementById('pet-select-grid');
    if (!grid) return;

    grid.innerHTML = Object.entries(GameData.PET_TYPES).map(([key, pet]) => {
      const firstSkill = Object.values(GameData.SKILLS).find(s => s.type === key);
      return `
        <div class="pet-select-card ${this.selectedPetType === key ? 'selected' : ''}" data-pet-type="${key}">
          <div class="ps-emoji">${pet.emoji}</div>
          <div class="ps-name">${pet.name}</div>
          <div class="ps-trait">${pet.trait}</div>
          <div class="ps-desc">${pet.desc}</div>
          <div class="ps-skill">${firstSkill ? firstSkill.name + ': ' + firstSkill.desc : ''}</div>
        </div>
      `;
    }).join('');

    // 绑定宠物选择（使用事件委托，只绑定一次）
    if (!grid._petSelectBound) {
      grid._petSelectBound = true;
      grid.addEventListener('click', (e) => {
        const card = e.target.closest('.pet-select-card');
        if (card) {
          this.selectedPetType = card.dataset.petType;
          grid.querySelectorAll('.pet-select-card').forEach(c => c.classList.remove('selected'));
          card.classList.add('selected');
        }
      });
    }
  }

  // ==================== 销毁 ====================

  destroy() {
    this._stopTaskTimer();
    this._stopMiniGameTimer();
    this._closeModal();
    const toastContainer = document.getElementById('toast-container');
    if (toastContainer) toastContainer.innerHTML = '';
  }

  // ==================== 小游戏 ====================

  _startMiniGame(gameType, difficulty) {
    const selectEl = document.getElementById('minigame-select');
    const playEl = document.getElementById('minigame-play');
    if (selectEl) selectEl.classList.add('hidden');
    if (playEl) {
      playEl.classList.remove('hidden');
      
      if (gameType === 'memory') {
        this._initMemoryGame(difficulty);
      } else if (gameType === 'math') {
        this._initMathGame(difficulty);
      }
    }
  }

  _exitMiniGame() {
    const selectEl = document.getElementById('minigame-select');
    const playEl = document.getElementById('minigame-play');
    if (selectEl) selectEl.classList.remove('hidden');
    if (playEl) {
      playEl.classList.add('hidden');
      playEl.innerHTML = '';
    }
    this._stopMiniGameTimer();
    this._currentMiniGame = null;
    this.updateAll();
  }

  // ---- 记忆翻牌 ----

  _initMemoryGame(difficulty) {
    this._currentMiniGame = this.engine.miniGameManager.initMemoryGame(difficulty);
    this._miniGameType = 'memory';
    const playEl = document.getElementById('minigame-play');
    if (!playEl) return;
    
    const gridCols = this._currentMiniGame.cards.length <= 8 ? 4 : 4;
    playEl.innerHTML = `
      <div style="text-align:center;margin-bottom:12px;">
        <div style="font-size:16px;font-weight:700;">🃏 记忆翻牌</div>
        <div class="game-timer" id="mg-timer">⏱️ 准备开始</div>
        <div style="font-size:12px;color:var(--text-light);">配对: ${this._currentMiniGame.matchedPairs}/${this._currentMiniGame.totalPairs} | 翻牌: ${this._currentMiniGame.moves}次</div>
      </div>
      <div class="memory-grid" id="memory-grid" style="grid-template-columns:repeat(${gridCols},70px);"></div>
      <div style="text-align:center;margin-top:12px;">
        <button class="btn btn-danger btn-small" id="btn-exit-minigame">退出游戏</button>
      </div>
    `;
    
    // 渲染卡片
    this._renderMemoryCards();
    
    // 绑定事件
    document.getElementById('btn-exit-minigame').onclick = () => this._exitMiniGame();
    
    // 启动计时器
    this._startMiniGameTimer();
  }

  _renderMemoryCards() {
    const grid = document.getElementById('memory-grid');
    if (!grid || !this._currentMiniGame) return;
    
    grid.innerHTML = this._currentMiniGame.cards.map(card => {
      let cls = 'memory-card';
      if (card.flipped || card.matched) cls += ' flipped';
      if (card.matched) cls += ' matched';
      const content = (card.flipped || card.matched) ? card.icon : '❓';
      return `<div class="${cls}" data-card-id="${card.id}">${content}</div>`;
    }).join('');
    
    // 卡片点击事件
    grid.onclick = (e) => {
      const cardEl = e.target.closest('.memory-card');
      if (!cardEl) return;
      const cardId = parseInt(cardEl.dataset.cardId);
      this._handleMemoryFlip(cardId);
    };
  }

  _handleMemoryFlip(cardId) {
    if (!this._currentMiniGame) return;
    
    const result = this.engine.miniGameManager.flipCard(this._currentMiniGame, cardId);
    try { this.engine.soundManager.cardFlip(); } catch(e) {}
    this._renderMemoryCards();
    this._updateMemoryInfo();
    
    if (result.matched) {
      try { this.engine.soundManager.cardMatch(); } catch(e) {}
    } else if (result.flipBack) {
      try { this.engine.soundManager.cardMismatch(); } catch(e) {}
      // 延迟翻回
      setTimeout(() => {
        if (this._currentMiniGame) {
          this.engine.miniGameManager.flipBackCards(this._currentMiniGame, result.cards);
          this._renderMemoryCards();
        }
      }, 800);
    }
    
    if (result.finished && result.won) {
      setTimeout(() => this._finishMiniGame(), 500);
    }
  }

  _updateMemoryInfo() {
    if (!this._currentMiniGame) return;
    const infoEl = document.querySelector('#minigame-play > div:first-child > div:last-child');
    if (infoEl) {
      infoEl.textContent = `配对: ${this._currentMiniGame.matchedPairs}/${this._currentMiniGame.totalPairs} | 翻牌: ${this._currentMiniGame.moves}次 | 失误: ${this._currentMiniGame.mistakes}次`;
    }
  }

  // ---- 速算挑战 ----

  _initMathGame(difficulty) {
    this._currentMiniGame = this.engine.miniGameManager.initMathGame(difficulty);
    this._miniGameType = 'math';
    const playEl = document.getElementById('minigame-play');
    if (!playEl) return;
    
    playEl.innerHTML = `
      <div style="text-align:center;margin-bottom:12px;">
        <div style="font-size:16px;font-weight:700;">🧮 速算挑战</div>
        <div class="game-timer" id="mg-timer">⏱️ 准备开始</div>
        <div style="font-size:12px;color:var(--text-light);" id="math-progress">第 1/${this._currentMiniGame.questions.length} 题 | 正确: 0</div>
      </div>
      <div id="math-game-area"></div>
      <div style="text-align:center;margin-top:12px;">
        <button class="btn btn-danger btn-small" id="btn-exit-minigame">退出游戏</button>
      </div>
    `;
    
    document.getElementById('btn-exit-minigame').onclick = () => this._exitMiniGame();
    this._startMiniGameTimer();
    this._renderMathQuestion();
  }

  _renderMathQuestion() {
    if (!this._currentMiniGame || this._currentMiniGame.finished) return;
    
    const area = document.getElementById('math-game-area');
    if (!area) return;
    
    const q = this._currentMiniGame.questions[this._currentMiniGame.currentIndex];
    const progress = document.getElementById('math-progress');
    if (progress) {
      progress.textContent = `第 ${this._currentMiniGame.currentIndex + 1}/${this._currentMiniGame.questions.length} 题 | 正确: ${this._currentMiniGame.correctCount}`;
    }
    
    area.innerHTML = `
      <div style="text-align:center;padding:20px;">
        <div class="math-question">${q.question}</div>
        <div style="margin-top:16px;display:flex;justify-content:center;align-items:center;gap:12px;">
          <input type="number" class="math-input" id="math-answer-input" placeholder="?" autofocus>
          <button class="btn btn-primary" id="btn-math-submit" style="padding:12px 20px;">确定</button>
        </div>
      </div>
    `;
    
    const input = document.getElementById('math-answer-input');
    const submitBtn = document.getElementById('btn-math-submit');
    
    const submitAnswer = () => {
      const val = input.value.trim();
      if (val === '') return;
      this._handleMathAnswer(parseInt(val));
    };
    
    submitBtn.onclick = submitAnswer;
    input.onkeydown = (e) => { if (e.key === 'Enter') submitAnswer(); };
    input.focus();
  }

  _handleMathAnswer(userAnswer) {
    if (!this._currentMiniGame) return;
    
    const result = this.engine.miniGameManager.submitMathAnswer(this._currentMiniGame, userAnswer);
    
    if (result.correct) {
      try { this.engine.soundManager.mathCorrect(); } catch(e) {}
      this.showToast('✅ 正确！', 'success');
    } else {
      try { this.engine.soundManager.mathWrong(); } catch(e) {}
      this.showToast('❌ 错误！答案是 ' + this._currentMiniGame.questions[this._currentMiniGame.currentIndex - 1].answer, 'error');
    }
    
    if (result.finished) {
      setTimeout(() => this._finishMiniGame(), 800);
    } else if (result.nextQuestion) {
      this._renderMathQuestion();
    }
  }

  // ---- 通用 ----

  _startMiniGameTimer() {
    this._stopMiniGameTimer();
    this._miniGameTimerInterval = setInterval(() => {
      if (!this._currentMiniGame || this._currentMiniGame.finished) {
        this._stopMiniGameTimer();
        return;
      }
      
      const timerEl = document.getElementById('mg-timer');
      if (!timerEl) return;
      
      if (this._miniGameType === 'memory') {
        const elapsed = Date.now() - this._currentMiniGame.startTime;
        const remaining = Math.max(0, this._currentMiniGame.timeLimit - elapsed);
        const secs = Math.ceil(remaining / 1000);
        timerEl.textContent = `⏱️ ${secs}秒`;
        timerEl.className = 'game-timer' + (secs <= 10 ? ' urgent' : '');
        
        const timeout = this.engine.miniGameManager.checkMemoryTimeout(this._currentMiniGame);
        if (timeout) {
          this.showToast('⏰ 时间到！', 'warning');
          setTimeout(() => this._finishMiniGame(), 500);
        }
      } else if (this._miniGameType === 'math') {
        const elapsed = Date.now() - this._currentMiniGame.startTime;
        const secs = Math.floor(elapsed / 1000);
        timerEl.textContent = `⏱️ ${secs}秒`;
        
        const timeout = this.engine.miniGameManager.checkMathTimeout(this._currentMiniGame);
        if (timeout) {
          if (timeout.finished) {
            this.showToast('⏰ 时间到！', 'warning');
            setTimeout(() => this._finishMiniGame(), 500);
          } else {
            this.showToast('⏰ 超时！跳到下一题', 'warning');
            this._renderMathQuestion();
          }
        }
      }
    }, 200);
  }

  _stopMiniGameTimer() {
    if (this._miniGameTimerInterval) {
      clearInterval(this._miniGameTimerInterval);
      this._miniGameTimerInterval = null;
    }
  }

  _finishMiniGame() {
    this._stopMiniGameTimer();
    if (!this._currentMiniGame) return;
    
    let result;
    if (this._miniGameType === 'memory') {
      result = this.engine.miniGameManager.settleMemoryGame(this._currentMiniGame);
    } else {
      result = this.engine.miniGameManager.settleMathGame(this._currentMiniGame);
    }
    
    this.engine.saveGame();
    
    // 显示结果
    const playEl = document.getElementById('minigame-play');
    if (playEl) {
      const icon = result.won ? '🎉' : '😔';
      const title = result.won ? (result.isPerfect ? '完美通关！' : '挑战成功！') : '挑战失败';
      
      let details = '';
      if (this._miniGameType === 'memory') {
        details = `用时${result.time}秒 | 翻牌${result.moves}次 | 失误${result.mistakes}次`;
      } else {
        details = `正确${result.correct}/${result.total} | 正确率${result.accuracy}% | 用时${result.time}秒`;
      }
      
      playEl.innerHTML = `
        <div class="game-result" style="margin-top:20px;">
          <div class="result-icon">${icon}</div>
          <div class="result-title">${title}</div>
          <div style="font-size:13px;color:var(--text-light);margin-bottom:12px;">${details}</div>
          ${result.reward.coins > 0 ? `<div class="result-reward">🪙 +${result.reward.coins}  ⭐ +${result.reward.exp}</div>` : '<div style="font-size:13px;color:var(--text-light);">未获得奖励</div>'}
          ${result.isPerfect ? '<div style="font-size:14px;color:#FF6B6B;margin-top:8px;font-weight:700;">🌟 完美奖励！</div>' : ''}
          <button class="btn btn-primary" id="btn-back-minigame" style="margin-top:16px;padding:12px 30px;">返回</button>
        </div>
      `;
      
      document.getElementById('btn-back-minigame').onclick = () => this._exitMiniGame();
    }
    
    // 检查成就
    this.engine.achievementManager.checkAchievements();
  }
}
